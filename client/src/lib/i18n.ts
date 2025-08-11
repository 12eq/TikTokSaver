export const translations = {
  en: {
    // Header
    "app.title": "Download from TikTok",
    "app.subtitle": "Fast & Watermark-free",
    "nav.language": "عربي",
    
    // Hero
    "hero.title": "Download TikTok Videos",
    "hero.description": "Remove watermarks and download your favorite TikTok videos in high quality. Fast, secure, and completely free.",
    
    // Form
    "form.url.label": "TikTok Video URL",
    "form.url.placeholder": "https://www.tiktok.com/@username/video/...",
    "form.download.button": "Download Video",
    "form.processing": "Processing",
    
    // Preview
    "preview.title": "Video Preview",
    "preview.duration": "Duration:",
    "preview.quality": "Quality:",
    "preview.size": "Size:",
    "preview.author": "Author:",
    "preview.download.hd": "Download HD (No Watermark)",
    "preview.download.audio": "Download Audio Only",
    
    // Features
    "features.fast.title": "Lightning Fast",
    "features.fast.description": "Download videos in seconds with our optimized servers",
    "features.secure.title": "100% Secure",
    "features.secure.description": "Your privacy is protected. We don't store any videos",
    "features.mobile.title": "Mobile Friendly",
    "features.mobile.description": "Works perfectly on all devices and platforms",
    
    // Footer
    "footer.copyright": "© 2024 Download from TikTok. Free and always will be.",
    
    // Errors
    "error.url.required": "Please enter a TikTok URL",
    "error.url.invalid": "Please enter a valid TikTok URL",
    "error.processing": "API temporarily unavailable. Showing demo video.",
    "demo.notice": "Demo Mode: API issues detected, showing sample video",
  },
  ar: {
    // Header
    "app.title": "تحميل من تيك توك",
    "app.subtitle": "سريع وبدون علامة مائية",
    "nav.language": "English",
    
    // Hero
    "hero.title": "تحميل فيديوهات تيك توك",
    "hero.description": "قم بإزالة العلامات المائية وتحميل فيديوهات تيك توك المفضلة لديك بجودة عالية. سريع وآمن ومجاني تماماً.",
    
    // Form
    "form.url.label": "رابط فيديو تيك توك",
    "form.url.placeholder": "https://www.tiktok.com/@username/video/...",
    "form.download.button": "تحميل الفيديو",
    "form.processing": "جاري المعالجة",
    
    // Preview
    "preview.title": "معاينة الفيديو",
    "preview.duration": "المدة:",
    "preview.quality": "الجودة:",
    "preview.size": "الحجم:",
    "preview.author": "الكاتب:",
    "preview.download.hd": "تحميل HD (بدون علامة مائية)",
    "preview.download.audio": "تحميل الصوت فقط",
    
    // Features
    "features.fast.title": "سريع البرق",
    "features.fast.description": "قم بتحميل الفيديوهات في ثوانٍ مع خوادمنا المحسنة",
    "features.secure.title": "آمن 100%",
    "features.secure.description": "خصوصيتك محمية. نحن لا نحفظ أي فيديوهات",
    "features.mobile.title": "متوافق مع الهاتف",
    "features.mobile.description": "يعمل بشكل مثالي على جميع الأجهزة والمنصات",
    
    // Footer
    "footer.copyright": "© 2024 تحميل من تيك توك. مجاني وسيبقى كذلك دائماً.",
    
    // Errors
    "error.url.required": "يرجى إدخال رابط تيك توك",
    "error.url.invalid": "يرجى إدخال رابط تيك توك صحيح", 
    "error.processing": "API غير متاح مؤقتاً. عرض فيديو تجريبي.",
    "demo.notice": "وضع التجربة: تم اكتشاف مشاكل في API، عرض فيديو عينة",
  }
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;
