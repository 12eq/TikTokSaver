import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { downloadRequestSchema, videoInfoSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Download TikTok video endpoint
  app.post("/api/download", async (req, res) => {
    try {
      const { url } = downloadRequestSchema.parse(req.body);
      
      // Check cache first
      const cached = await storage.getCachedVideo(url);
      if (cached) {
        return res.json(cached.videoInfo);
      }

      // Extract video ID from TikTok URL
      const videoId = extractVideoId(url);
      if (!videoId) {
        return res.status(400).json({ error: "Invalid TikTok URL format" });
      }

      // Call RapidAPI to get video info
      const rapidApiKey = process.env.RAPIDAPI_KEY || "7f18671d8amsh500c211bcfc01c0p1bfdeejsn2cc2f76c8d1a";
      
      const response = await fetch("https://tiktok-scraper7.p.rapidapi.com/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": rapidApiKey,
          "X-RapidAPI-Host": "tiktok-scraper7.p.rapidapi.com"
        },
        body: JSON.stringify({
          url: url,
          hd: 1
        })
      });

      if (!response.ok) {
        throw new Error(`RapidAPI request failed: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (!data.data || data.data.code !== 0) {
        return res.status(400).json({ 
          error: "Failed to process video. Please check the URL and try again." 
        });
      }

      const videoData = data.data.data;
      
      const videoInfo = {
        id: videoData.id || videoId,
        title: videoData.title || "TikTok Video",
        duration: videoData.duration || 0,
        thumbnail: videoData.cover || videoData.origin_cover || "",
        downloadUrl: videoData.hdplay || videoData.play || "",
        quality: videoData.hdplay ? "HD 1080p" : "Standard",
        size: Math.round((videoData.size || 5000000) / 1024 / 1024 * 10) / 10, // Convert to MB
        author: videoData.author?.nickname || "TikTok User",
        createdAt: new Date().toISOString()
      };

      // Validate the video info
      const validatedVideoInfo = videoInfoSchema.parse(videoInfo);

      // Cache the result
      await storage.setCachedVideo(url, {
        url,
        videoInfo: validatedVideoInfo,
        cachedAt: Date.now()
      });

      res.json(validatedVideoInfo);
      
    } catch (error) {
      console.error("Download error:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Invalid request data", 
          details: error.errors 
        });
      }
      
      res.status(500).json({ 
        error: "Failed to process video. Please try again later." 
      });
    }
  });

  // Get video info without processing (for preview)
  app.post("/api/video-info", async (req, res) => {
    try {
      const { url } = downloadRequestSchema.parse(req.body);
      
      // Check cache first
      const cached = await storage.getCachedVideo(url);
      if (cached) {
        return res.json(cached.videoInfo);
      }

      res.status(404).json({ error: "Video not found in cache. Please process it first." });
      
    } catch (error) {
      console.error("Video info error:", error);
      res.status(400).json({ error: "Invalid request" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function extractVideoId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/');
    
    // Handle different TikTok URL formats
    if (pathParts.includes('video')) {
      const videoIndex = pathParts.indexOf('video');
      return pathParts[videoIndex + 1] || null;
    }
    
    // Handle short URLs like vm.tiktok.com
    if (urlObj.hostname.includes('vm.tiktok.com')) {
      return pathParts[1] || null;
    }
    
    // Handle @username/video/id format
    if (pathParts.length >= 3 && pathParts[2]) {
      return pathParts[2];
    }
    
    // Handle mobile URLs like m.tiktok.com
    if (urlObj.hostname.includes('m.tiktok.com') && pathParts.includes('v')) {
      const videoIndex = pathParts.indexOf('v');
      return pathParts[videoIndex + 1] || null;
    }
    
    // Extract from query parameters as fallback
    const searchParams = urlObj.searchParams;
    const videoParam = searchParams.get('video') || searchParams.get('id');
    if (videoParam) {
      return videoParam;
    }
    
    return url; // Return full URL as fallback
  } catch {
    return null;
  }
}
