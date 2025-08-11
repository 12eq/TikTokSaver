import { Zap, Shield, Smartphone } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Zap,
      titleKey: 'features.fast.title' as const,
      descriptionKey: 'features.fast.description' as const,
      gradient: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Shield,
      titleKey: 'features.secure.title' as const,
      descriptionKey: 'features.secure.description' as const,
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Smartphone,
      titleKey: 'features.mobile.title' as const,
      descriptionKey: 'features.mobile.description' as const,
      gradient: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-12">
      {features.map((feature, index) => (
        <div key={index} className="glass rounded-2xl p-6 text-center">
          <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
            <feature.icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">
            {t(feature.titleKey)}
          </h3>
          <p className="text-white/70">
            {t(feature.descriptionKey)}
          </p>
        </div>
      ))}
    </div>
  );
}
