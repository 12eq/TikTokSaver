import { type CachedVideo } from "@shared/schema";

export interface IStorage {
  getCachedVideo(url: string): Promise<CachedVideo | undefined>;
  setCachedVideo(url: string, videoInfo: CachedVideo): Promise<void>;
  clearExpiredCache(): Promise<void>;
}

export class MemStorage implements IStorage {
  private cache: Map<string, CachedVideo>;
  private readonly CACHE_DURATION = 60 * 60 * 1000; // 1 hour

  constructor() {
    this.cache = new Map();
    // Clear expired cache every 30 minutes
    setInterval(() => {
      this.clearExpiredCache();
    }, 30 * 60 * 1000);
  }

  async getCachedVideo(url: string): Promise<CachedVideo | undefined> {
    const cached = this.cache.get(url);
    if (!cached) return undefined;
    
    // Check if cache is expired
    if (Date.now() - cached.cachedAt > this.CACHE_DURATION) {
      this.cache.delete(url);
      return undefined;
    }
    
    return cached;
  }

  async setCachedVideo(url: string, videoInfo: CachedVideo): Promise<void> {
    this.cache.set(url, videoInfo);
  }

  async clearExpiredCache(): Promise<void> {
    const now = Date.now();
    const entries = Array.from(this.cache.entries());
    for (const [url, cached] of entries) {
      if (now - cached.cachedAt > this.CACHE_DURATION) {
        this.cache.delete(url);
      }
    }
  }
}

export const storage = new MemStorage();
