import { Download, Music, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { VideoInfo } from '@/types/video';

interface VideoPreviewProps {
  videoInfo: VideoInfo;
}

export function VideoPreview({ videoInfo }: VideoPreviewProps) {
  const { t } = useLanguage();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass rounded-3xl p-8 animate-fade-in">
      <h3 className="text-2xl font-bold text-white mb-6">
        {t('preview.title')}
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Video Thumbnail */}
        <div className="relative">
          <img
            src={videoInfo.thumbnail}
            alt="Video Thumbnail"
            className="w-full aspect-[9/16] object-cover rounded-2xl shadow-2xl"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600';
            }}
          />
          <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Play className="w-6 h-6 text-white ml-1" />
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="space-y-4">
          <div>
            <h4 className="text-white font-semibold mb-2">{videoInfo.title}</h4>
            <div className="space-y-2 text-white/80">
              <p><strong>{t('preview.duration')}</strong> {formatDuration(videoInfo.duration)}</p>
              <p><strong>{t('preview.quality')}</strong> {videoInfo.quality}</p>
              <p><strong>{t('preview.size')}</strong> {videoInfo.size} MB</p>
              <p><strong>{t('preview.author')}</strong> {videoInfo.author}</p>
            </div>
          </div>

          {/* Download Options */}
          <div className="space-y-3">
            <button
              onClick={() => handleDownload(videoInfo.downloadUrl, `tiktok-${videoInfo.id}.mp4`)}
              className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <Download className="w-4 h-4" />
              <span>{t('preview.download.hd')}</span>
            </button>
            
            <button
              onClick={() => handleDownload(videoInfo.downloadUrl, `tiktok-audio-${videoInfo.id}.mp3`)}
              className="w-full py-3 px-6 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <Music className="w-4 h-4" />
              <span>{t('preview.download.audio')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
