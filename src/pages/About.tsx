import React from 'react';
import { Sparkles, Heart, Leaf } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@/assets/hero-image.jpg';

const About: React.FC = () => {
  const { language, isRTL } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Athar Studio"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        </div>
        
        <div className="athar-container relative z-10">
          <div className="max-w-2xl animate-slide-up">
            <p className="text-sm font-medium text-primary mb-4">Our Story</p>
            <h1 className="font-serif text-4xl font-bold md:text-5xl lg:text-6xl mb-6">
              {language === 'ar' ? 'عن أثر' : 'About Athar'}
            </h1>
            <p className="text-lg text-muted-foreground">
              {language === 'ar' 
                ? 'أثر تعني الأثر الذي نتركه. كل قطعة نصنعها تحمل بصمة فريدة.'
                : '"Athar" means the mark we leave behind. Every piece we create carries a unique imprint.'}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="athar-section">
        <div className="athar-container">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="athar-card text-center animate-fade-in">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-6">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">
                {language === 'ar' ? 'حرفية يدوية' : 'Handcrafted'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'كل قطعة مصنوعة يدوياً بعناية فائقة وإتقان مصري أصيل'
                  : 'Each piece is meticulously handcrafted with authentic Egyptian craftsmanship'}
              </p>
            </div>

            <div className="athar-card text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">
                {language === 'ar' ? 'مصنوع بحب' : 'Made with Love'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'نضع قلوبنا في كل قطعة لنصنع لك تجربة فريدة'
                  : 'We pour our hearts into every piece to create a unique experience for you'}
              </p>
            </div>

            <div className="athar-card text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-6">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">
                {language === 'ar' ? 'صديق للبيئة' : 'Eco-Friendly'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'ar' 
                  ? 'نستخدم مواد مستدامة وصديقة للبيئة في جميع منتجاتنا'
                  : 'We use sustainable and eco-friendly materials in all our products'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="athar-section bg-surface-sunken">
        <div className="athar-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold mb-6">
              {language === 'ar' ? 'قصتنا' : 'Our Story'}
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                {language === 'ar' 
                  ? 'بدأت أثر كحلم صغير في عام 2023، حين أردنا أن نجمع بين جمال الخرسانة وسحر الشموع العطرية.'
                  : 'Athar began as a small dream in 2023, when we wanted to combine the beauty of concrete with the magic of scented candles.'}
              </p>
              <p>
                {language === 'ar' 
                  ? 'اليوم، نفخر بأننا نصنع قطعاً فنية فريدة تضيف لمسة من الدفء والأناقة لكل منزل مصري.'
                  : 'Today, we take pride in creating unique art pieces that add a touch of warmth and elegance to every Egyptian home.'}
              </p>
              <p>
                {language === 'ar' 
                  ? 'كل قطعة تحكي قصة، وتحمل جزءاً من روحنا وإبداعنا.'
                  : 'Every piece tells a story and carries a part of our soul and creativity.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
