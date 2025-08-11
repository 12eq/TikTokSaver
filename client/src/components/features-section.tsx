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
    <div className="grid md:grid-cols-3 gap-8 mt-16">
      {features.map((feature, index) => (
        <div key={index} className="neo-glass rounded-3xl p-8 text-center hover:scale-105 transition-all duration-300 group">
          <div className={`w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            <feature.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-white font-bold text-xl mb-4">
            {t(feature.titleKey)}
          </h3>
          <p className="text-gray-300 leading-relaxed">
            {t(feature.descriptionKey)}
          </p>
        </div>
      ))}
    </div>
  );
}
