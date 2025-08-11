import { z } from "zod";

export const downloadRequestSchema = z.object({
  url: z.string().url().refine((url) => url.includes('tiktok.com'), {
    message: "Must be a valid TikTok URL"
  })
});

export const videoInfoSchema = z.object({
  id: z.string(),
  title: z.string(),
  duration: z.number(),
  thumbnail: z.string(),
  downloadUrl: z.string(),
  quality: z.string(),
  size: z.number(),
  author: z.string(),
  createdAt: z.string()
});

export const cachedVideoSchema = z.object({
  url: z.string(),
  videoInfo: videoInfoSchema,
  cachedAt: z.number()
});

export type DownloadRequest = z.infer<typeof downloadRequestSchema>;
export type VideoInfo = z.infer<typeof videoInfoSchema>;
export type CachedVideo = z.infer<typeof cachedVideoSchema>;
