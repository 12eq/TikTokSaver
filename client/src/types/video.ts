export interface VideoInfo {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  downloadUrl: string;
  quality: string;
  size: number;
  author: string;
  createdAt: string;
}

export interface DownloadState {
  isLoading: boolean;
  error: string | null;
  videoInfo: VideoInfo | null;
}
