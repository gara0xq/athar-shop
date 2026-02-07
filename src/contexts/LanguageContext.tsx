import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.customize': 'Customize',
    'nav.about': 'About',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cart': 'Cart',
    'nav.track': 'Track Order',
    
    // Hero
    'hero.title': 'Handcrafted Concrete & Candles',
    'hero.subtitle': 'Create your own piece of art. Each creation tells a story, shaped by your vision and our craftsmanship.',
    'hero.cta.shop': 'Shop Collection',
    'hero.cta.customize': 'Create Your Own',
    
    // Shop
    'shop.title': 'Our Collection',
    'shop.readyMade': 'Ready-Made',
    'shop.custom': 'Custom Pieces',
    'shop.filter': 'Filter',
    'shop.sort': 'Sort',
    'shop.addToCart': 'Add to Cart',
    'shop.delivery': 'Delivery',
    'shop.days': 'days',
    'shop.inStock': 'In Stock',
    'shop.outOfStock': 'Out of Stock',
    
    // Customizer
    'customize.title': 'Create Your Piece',
    'customize.shape': 'Choose Shape',
    'customize.color': 'Select Color',
    'customize.candle': 'Add Candle',
    'customize.scent': 'Choose Scent',
    'customize.preview': 'Live Preview',
    'customize.price': 'Total Price',
    'customize.addToCart': 'Add to Cart',
    'customize.delivery': '7 days delivery',
    'customize.depositRequired': 'Deposit required',
    
    // Footer
    'footer.tagline': 'Crafting moments, one piece at a time.',
    'footer.quickLinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.followUs': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    
    // General
    'currency': 'EGP',
    'shipping.cairo': 'Cairo & Giza: 50 EGP',
    'shipping.other': 'Other governorates: 100 EGP',
    'shipping.metro': 'Free delivery to nearest metro',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.shop': 'المتجر',
    'nav.customize': 'صمم قطعتك',
    'nav.about': 'عن أثر',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.contact': 'تواصل معنا',
    'nav.cart': 'السلة',
    'nav.track': 'تتبع الطلب',
    
    // Hero
    'hero.title': 'خرسانة وشموع مصنوعة يدوياً',
    'hero.subtitle': 'اصنع قطعتك الفنية الخاصة. كل إبداع يحكي قصة، شكّلها بخيالك وصنعناها بإتقاننا.',
    'hero.cta.shop': 'تسوق المجموعة',
    'hero.cta.customize': 'صمم قطعتك',
    
    // Shop
    'shop.title': 'مجموعتنا',
    'shop.readyMade': 'جاهزة للشحن',
    'shop.custom': 'قطع مخصصة',
    'shop.filter': 'تصفية',
    'shop.sort': 'ترتيب',
    'shop.addToCart': 'أضف للسلة',
    'shop.delivery': 'التوصيل',
    'shop.days': 'أيام',
    'shop.inStock': 'متوفر',
    'shop.outOfStock': 'غير متوفر',
    
    // Customizer
    'customize.title': 'اصنع قطعتك',
    'customize.shape': 'اختر الشكل',
    'customize.color': 'اختر اللون',
    'customize.candle': 'أضف شمعة',
    'customize.scent': 'اختر الرائحة',
    'customize.preview': 'معاينة حية',
    'customize.price': 'السعر الإجمالي',
    'customize.addToCart': 'أضف للسلة',
    'customize.delivery': 'التوصيل خلال ٧ أيام',
    'customize.depositRequired': 'يتطلب عربون',
    
    // Footer
    'footer.tagline': 'نصنع لحظات، قطعة تلو الأخرى.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.support': 'الدعم',
    'footer.followUs': 'تابعنا',
    'footer.rights': 'جميع الحقوق محفوظة.',
    
    // General
    'currency': 'ج.م',
    'shipping.cairo': 'القاهرة والجيزة: ٥٠ ج.م',
    'shipping.other': 'المحافظات الأخرى: ١٠٠ ج.م',
    'shipping.metro': 'توصيل مجاني لأقرب محطة مترو',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('athar-language', lang);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('athar-language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
