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
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-inter'} bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-x-hidden`}>
      
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Moving gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-15 blur-3xl animate-float animation-delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full opacity-10 blur-3xl animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute top-1/2 right-10 w-64 h-64 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full opacity-20 blur-3xl animate-float animation-delay-3000"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `url("data:image/svg+xml,<svg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'><g fill='none' fill-rule='evenodd'><g fill='%23ffffff' fill-opacity='0.02'><circle cx='30' cy='30' r='1'/></g></g></svg>")`
        }}></div>
      </div>

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="neo-glass rounded-full px-8 py-4">
          <div className={`flex items-center space-x-6 ${isRTL ? 'space-x-reverse' : ''}`}>
            {/* Logo */}
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center">
                <FaTiktok className="text-white text-lg" />
              </div>
              <span className="text-white font-bold text-lg hidden md:block">{t('app.title')}</span>
            </div>
            
            {/* Navigation Items */}
            <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-32 px-6 pb-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="mb-8">
            <div className="inline-block neo-glass rounded-full p-8 mb-6">
              <Download className="w-20 h-20 text-transparent bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text" />
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-transparent bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('hero.description')}
            </p>
          </div>
        </div>

        {/* Download Section */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="neo-glass rounded-3xl p-8">
            <DownloadForm onVideoProcessed={handleVideoProcessed} />
          </div>
        </div>

        {/* Video Preview */}
        {videoInfo && (
          <div id="video-preview" className="max-w-4xl mx-auto mb-16">
            <VideoPreview videoInfo={videoInfo} />
          </div>
        )}

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto">
          <FeaturesSection />
        </div>

        {/* Social Links Section */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="neo-glass rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white text-center mb-6">تابعنا على وسائل التواصل</h3>
            <div className={`flex justify-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <a
                href="https://tiktok.com/@247z_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse neo-glass rounded-2xl p-6 text-white hover:scale-105 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                  <FaTiktok className="text-xl text-white group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-bold">TikTok</p>
                  <p className="text-gray-300 text-sm">@247z_</p>
                </div>
              </a>
              <a
                href="https://instagram.com/247z_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse neo-glass rounded-2xl p-6 text-white hover:scale-105 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <FaInstagram className="text-xl text-white group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="font-bold">Instagram</p>
                  <p className="text-gray-300 text-sm">@247z_</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-16 pb-8">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="neo-glass rounded-2xl p-6">
            <p className="text-gray-400">{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
