import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export function LanguageToggle() {
  const { toggleLanguage, t } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="glass rounded-xl px-4 py-2 text-white hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse"
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium">{t('nav.language')}</span>
    </button>
  );
}
