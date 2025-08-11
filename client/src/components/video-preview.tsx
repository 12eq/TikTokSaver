import { Download, Music, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { VideoInfo } from '@/types/video';

interface VideoPreviewProps {
  videoInfo: VideoInfo;
}

export function VideoPreview({ videoInfo }: VideoPreviewProps) {
  const { t } = useLanguage();
  
  // Check if this is demo data
  const isDemoMode = videoInfo.title.includes("Demo") || videoInfo.author === "Demo User" || videoInfo.author === "Demo Mode";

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
    <div className="neo-glass rounded-3xl p-8 animate-fade-in">
      {isDemoMode && (
        <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-2xl p-4 mb-6 text-center">
          <p className="text-yellow-200 font-medium">{t('demo.notice')}</p>
        </div>
      )}
      <h3 className="text-3xl font-bold text-white mb-8 text-center">
        {t('preview.title')}
      </h3>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Video Thumbnail */}
        <div className="relative group">
          <img
            src={videoInfo.thumbnail}
            alt="Video Thumbnail"
            className="w-full aspect-[9/16] object-cover rounded-3xl shadow-2xl group-hover:scale-[1.02] transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-3xl flex items-center justify-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition-colors cursor-pointer">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="space-y-6">
          <div className="neo-glass rounded-2xl p-6">
            <h4 className="text-white font-bold text-xl mb-4">{videoInfo.title}</h4>
            <div className="grid grid-cols-2 gap-4 text-white/80">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span><strong>{t('preview.duration')}</strong> {formatDuration(videoInfo.duration)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                <span><strong>{t('preview.quality')}</strong> {videoInfo.quality}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                <span><strong>{t('preview.size')}</strong> {videoInfo.size} MB</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span><strong>{t('preview.author')}</strong> {videoInfo.author}</span>
              </div>
            </div>
          </div>

          {/* Download Options */}
          <div className="space-y-4">
            <button
              onClick={() => handleDownload(videoInfo.downloadUrl, `tiktok-${videoInfo.id}.mp4`)}
              className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-600 hover:via-green-600 hover:to-emerald-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-3 rtl:space-x-reverse shadow-lg hover:shadow-xl"
            >
              <Download className="w-5 h-5" />
              <span>{t('preview.download.hd')}</span>
            </button>
            
            <button
              onClick={() => handleDownload(videoInfo.downloadUrl, `tiktok-audio-${videoInfo.id}.mp3`)}
              className="w-full py-4 px-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 hover:from-indigo-600 hover:via-purple-600 hover:to-indigo-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-3 rtl:space-x-reverse shadow-lg hover:shadow-xl"
            >
              <Music className="w-5 h-5" />
              <span>{t('preview.download.audio')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
