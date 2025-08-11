import { useState } from 'react';
import { Download, Loader2, Clipboard } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { VideoInfo } from '@/types/video';

interface DownloadFormProps {
  onVideoProcessed: (video: VideoInfo) => void;
}

export function DownloadForm({ onVideoProcessed }: DownloadFormProps) {
  const [url, setUrl] = useState('');
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const downloadMutation = useMutation({
    mutationFn: async (url: string) => {
      const response = await apiRequest('POST', '/api/download', { url });
      return response.json();
    },
    onSuccess: (videoInfo: VideoInfo) => {
      onVideoProcessed(videoInfo);
      queryClient.invalidateQueries({ queryKey: ['/api/video-info'] });
    },
    onError: (error: any) => {
      if (error?.response?.status === 402) {
        toast({
          title: "API Setup Required",
          description: "Please configure your RapidAPI key for TikTok services",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Using Demo Mode",
          description: t('error.processing'),
          variant: "default"
        });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "Error",
        description: t('error.url.required'),
        variant: "destructive"
      });
      return;
    }

    const lowerUrl = url.toLowerCase();
    if (!lowerUrl.includes('tiktok.com')) {
      toast({
        title: "Error", 
        description: t('error.url.invalid'),
        variant: "destructive"
      });
      return;
    }

    downloadMutation.mutate(url);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.log('Failed to read clipboard');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-white/90 font-semibold mb-4 text-xl">
          {t('form.url.label')}
        </label>
        <div className="relative">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t('form.url.placeholder')}
            className={`w-full px-6 py-5 rounded-2xl neo-glass border-0 text-white placeholder-white/50 text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 ${isRTL ? 'pr-12' : 'pl-12'}`}
            disabled={downloadMutation.isPending}
          />
          <button
            type="button"
            onClick={handlePaste}
            className={`absolute top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors ${isRTL ? 'right-4' : 'left-4'}`}
          >
            <Clipboard className="w-5 h-5" />
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={downloadMutation.isPending}
        className="w-full py-5 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 text-white font-bold text-xl rounded-2xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-purple-400/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 rtl:space-x-reverse shadow-lg hover:shadow-xl"
      >
        {downloadMutation.isPending ? (
          <>
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>{t('form.processing')}</span>
            <div className="loading-dots"></div>
          </>
        ) : (
          <>
            <Download className="w-6 h-6" />
            <span>{t('form.download.button')}</span>
          </>
        )}
      </button>
    </form>
  );
}
