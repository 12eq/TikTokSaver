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
    <div className={`min-h-screen ${isRTL ? 'font-arabic' : 'font-inter'} bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 overflow-x-hidden relative`}>
      
      {/* Enhanced Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Primary gradient meshes */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-pink-900/30"></div>
        
        {/* Floating orbs with enhanced animations */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-pink-500/30 to-violet-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-32 right-16 w-80 h-80 bg-gradient-to-r from-cyan-400/25 to-blue-600/25 rounded-full blur-3xl animate-float animation-delay-1000"></div>
        <div className="absolute bottom-16 left-1/4 w-72 h-72 bg-gradient-to-r from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute top-1/3 right-8 w-64 h-64 bg-gradient-to-r from-yellow-400/25 to-orange-500/25 rounded-full blur-3xl animate-float animation-delay-3000"></div>
        <div className="absolute bottom-32 right-1/3 w-88 h-88 bg-gradient-to-r from-rose-500/20 to-pink-600/20 rounded-full blur-3xl animate-pulse-slow animation-delay-4000"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,<svg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'><g fill='none' fill-rule='evenodd'><g fill='%23ffffff' fill-opacity='0.03'><circle cx='40' cy='40' r='2'/></g></g></svg>")`
        }}></div>
        
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>
      </div>

      {/* Enhanced Floating Navbar */}
      <nav className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-4xl px-6">
        <div className="neo-glass rounded-3xl px-8 py-5 shadow-2xl border border-white/20">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Enhanced Logo Section */}
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 via-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaTiktok className="text-white text-xl" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-bold text-xl bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                  {t('app.title')}
                </h1>
                <p className="text-gray-300 text-sm">{t('app.subtitle')}</p>
              </div>
            </div>
            
            {/* Navigation Controls */}
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-40 px-6 pb-16">
        {/* Enhanced Hero Section */}
        <div className="max-w-6xl mx-auto text-center mb-20">
          <div className="mb-12">
            {/* Hero Icon with Animation */}
            <div className="relative inline-block mb-8">
              <div className="neo-glass rounded-3xl p-10 transform hover:scale-105 transition-all duration-500">
                <div className="relative">
                  <Download className="w-24 h-24 text-transparent bg-gradient-to-br from-pink-400 via-purple-500 to-violet-600 bg-clip-text drop-shadow-lg" />
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-violet-600/20 rounded-full blur-xl"></div>
                </div>
              </div>
              {/* Floating particles */}
              <div className="absolute top-2 right-2 w-3 h-3 bg-pink-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-violet-400 rounded-full animate-pulse animation-delay-1000"></div>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-black mb-8 leading-none">
              <span className="text-transparent bg-gradient-to-r from-white via-pink-200 via-purple-200 to-violet-200 bg-clip-text drop-shadow-2xl">
                {t('hero.title')}
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
              {t('hero.description')}
            </p>
            
            {/* Stats or Features Pills */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <div className="neo-glass rounded-full px-6 py-3">
                <span className="text-white font-semibold">✨ No Watermarks</span>
              </div>
              <div className="neo-glass rounded-full px-6 py-3">
                <span className="text-white font-semibold">🚀 HD Quality</span>
              </div>
              <div className="neo-glass rounded-full px-6 py-3">
                <span className="text-white font-semibold">🔒 100% Free</span>
              </div>
            </div>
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
