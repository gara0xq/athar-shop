import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { fetchFeaturedProducts, Product } from '@/lib/productController';
import heroImage from '@/assets/hero-image.jpg';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import Layout from '@/components/layout/Layout';

const Index: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fallback products in case Firebase is not configured
  const fallbackProducts: Product[] = [
    {
      id: '1',
      name: 'Geometric Candle Holder',
      nameAr: 'حامل شموع هندسي',
      price: 450,
      image: product1,
      category: 'Candles',
      stock: 5,
      deliveryDays: 2,
    },
    {
      id: '2',
      name: 'Wave Pattern Vessel',
      nameAr: 'إناء نقش الموج',
      price: 380,
      image: product2,
      category: 'Planters',
      stock: 3,
      deliveryDays: 2,
    },
    {
      id: '3',
      name: 'Cube Planter Set',
      nameAr: 'مجموعة أحواض مكعبة',
      price: 650,
      image: product3,
      category: 'Planters',
      stock: 8,
      deliveryDays: 2,
    },
  ];

  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await fetchFeaturedProducts(3);
        
        // If no products from Firebase, use fallback
        if (products.length === 0) {
          setFeaturedProducts(fallbackProducts);
        } else {
          setFeaturedProducts(products);
        }
      } catch (err) {
        console.error('Error loading featured products:', err);
        // Use fallback products when Firebase is not configured
        setFeaturedProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProducts();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Athar Studio handcrafted concrete and candles"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="athar-container relative z-10">
          <div className="max-w-2xl space-y-8 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Handcrafted in Egypt</span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {t('hero.title')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-muted-foreground md:text-xl max-w-lg">
              {t('hero.subtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button variant="hero" size="xl">
                  {t('hero.cta.shop')}
                  <ArrowRight className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
              <Link to="/customize">
                <Button variant="outline" size="xl">
                  {t('hero.cta.customize')}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      </section>

      {/* Featured Products */}
      <section className="athar-section bg-surface-sunken">
        <div className="athar-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-primary mb-2">Featured</p>
              <h2 className="font-serif text-3xl font-bold md:text-4xl">
                {t('shop.title')}
              </h2>
            </div>
            <Link to="/shop">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className={`h-4 w-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, index) => (
              <article
                key={product.id}
                className="group athar-card overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-muted">
                  <img
                    src={product.image}
                    alt={isRTL ? product.nameAr : product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Quick add button */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <Button variant="glass" className="w-full">
                      {t('shop.addToCart')}
                    </Button>
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-primary uppercase tracking-wider">
                    {product.category}
                  </p>
                  <h3 className="font-medium text-lg">
                    {isRTL ? product.nameAr : product.name}
                  </h3>
                  <p className="text-xl font-bold text-primary">
                    {product.price} {t('currency')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Customize CTA Section */}
      <section className="athar-section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        
        <div className="athar-container relative">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Image Grid */}
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted animate-float">
                  <img src={product1} alt="Custom piece" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted" style={{ animationDelay: '0.5s' }}>
                  <img src={product2} alt="Custom piece" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted animate-float" style={{ animationDelay: '1s' }}>
                  <img src={product3} alt="Custom piece" className="h-full w-full object-cover" />
                </div>
                <div className="aspect-square rounded-2xl bg-primary/10 flex items-center justify-center">
                  <div className="text-center p-6">
                    <p className="text-4xl font-serif font-bold text-primary">20+</p>
                    <p className="text-sm text-muted-foreground mt-2">Unique Shapes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" />
                <span>Game-Style Customizer</span>
              </div>
              
              <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                {t('customize.title')}
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0">
                Choose your shape, color, and scent. Watch your creation come to life in real-time. Each piece is uniquely yours.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link to="/customize">
                  <Button variant="hero" size="xl">
                    Start Creating
                    <ArrowRight className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                  </Button>
                </Link>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">7</p>
                  <p className="text-sm text-muted-foreground">Colors</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">20+</p>
                  <p className="text-sm text-muted-foreground">Shapes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">10+</p>
                  <p className="text-sm text-muted-foreground">Scents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      {/* <section className="py-8 border-y border-border bg-card/50">
        <div className="athar-container">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t('shipping.cairo')}
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t('shipping.other')}
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {t('shipping.metro')}
            </div>
          </div>
        </div>
      </section> */}
    </Layout>
  );
};

export default Index;
