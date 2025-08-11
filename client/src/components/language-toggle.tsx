import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export function LanguageToggle() {
  const { toggleLanguage, t } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="neo-glass rounded-2xl px-6 py-3 text-white hover:scale-105 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse font-medium"
    >
      <Globe className="w-5 h-5" />
      <span>{t('nav.language')}</span>
    </button>
  );
}
