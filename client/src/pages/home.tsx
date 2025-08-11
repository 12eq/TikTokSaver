import { useState } from 'react';
import { Download } from 'lucide-react';
import { FaTiktok, FaInstagram } from 'react-icons/fa';
import { useLanguage } from '@/contexts/language-context';
import { LanguageToggle } from '@/components/language-toggle';
import { ThemeToggle } from '@/components/theme-toggle';
import { DownloadForm } from '@/components/download-form';
import { VideoPreview } from '@/components/video-preview';
import { FeaturesSection } from '@/components/features-section';
import { VideoInfo } from '@/types/video';

export default function Home() {
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const { t, isRTL } = useLanguage();

  const handleVideoProcessed = (video: VideoInfo) => {
    setVideoInfo(video);
    // Scroll to preview
    setTimeout(() => {
      const preview = document.getElementById('video-preview');
      if (preview) {
        preview.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-inter'} bg-slate-50 dark:bg-slate-900 transition-all duration-300 overflow-x-hidden`}>
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 gradient-bg opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-emerald-500/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-5xl mx-auto">
          {/* Main Header Bar */}
          <div className="glass rounded-3xl p-6 mb-6">
            <div className="flex justify-between items-center">
              {/* Logo/Title */}
              <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                <div className="w-16 h-16 glass rounded-3xl flex items-center justify-center shadow-lg">
                  <FaTiktok className="text-2xl text-white" />
                </div>
                <div>
                  <h1 className="text-white font-bold text-2xl">{t('app.title')}</h1>
                  <p className="text-white/80 text-base">{t('app.subtitle')}</p>
                </div>
              </div>

              {/* Primary Controls */}
              <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </div>
          </div>
          
          {/* Secondary Menu Bar */}
          <div className="glass rounded-3xl p-4">
            <div className="flex justify-center items-center">
              <div className={`flex space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
                {/* Social Links with enhanced glass effect */}
                <a
                  href="https://tiktok.com/@247z_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-2xl p-4 text-white hover:bg-white/30 transition-all duration-300 hover:scale-110 hover:shadow-xl flex items-center space-x-2 rtl:space-x-reverse group"
                >
                  <FaTiktok className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">@247z_</span>
                </a>
                <a
                  href="https://instagram.com/247z_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-2xl p-4 text-white hover:bg-white/30 transition-all duration-300 hover:scale-110 hover:shadow-xl flex items-center space-x-2 rtl:space-x-reverse group"
                >
                  <FaInstagram className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="font-medium">@247z_</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 pb-12">
        <div className="max-w-2xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-block glass rounded-3xl p-6 mb-8 animate-float">
              <Download className="w-16 h-16 text-white mb-4 mx-auto" />
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {t('hero.title')}
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              {t('hero.description')}
            </p>
          </div>

          {/* Download Form */}
          <DownloadForm onVideoProcessed={handleVideoProcessed} />

          {/* Video Preview */}
          {videoInfo && (
            <div id="video-preview">
              <VideoPreview videoInfo={videoInfo} />
            </div>
          )}

          {/* Features Section */}
          <FeaturesSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-16 pb-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-white/70">{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
