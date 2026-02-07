import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById, Product } from '@/lib/productController';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language, isRTL, t } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const prod = await fetchProductById(id!);
        setProduct(prod);
      } catch (err) {
        setError(language === 'ar' ? 'تعذر تحميل المنتج' : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id, language]);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
              <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-muted-foreground">
              {language === 'ar' ? 'جاري تحميل المنتج...' : 'Loading product...'}
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-32">
          <p className="text-destructive font-medium text-lg">{error || (language === 'ar' ? 'المنتج غير موجود' : 'Product not found')}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="athar-section">
        <div className="athar-container max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <img src={product.image} alt={isRTL ? product.nameAr : product.name} className="w-full rounded-xl bg-muted object-cover aspect-square" />
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <h1 className="font-serif text-3xl font-bold mb-2">{isRTL ? product.nameAr : product.name}</h1>
              <p className="text-primary text-xl font-semibold mb-2">{product.price} {t('currency')}</p>
              <p className="text-muted-foreground mb-2">{isRTL ? product.descriptionAr : product.description}</p>
              <div className="flex gap-4 mb-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{product.category}</span>
                <span className="px-3 py-1 rounded-full bg-muted text-xs font-medium">{t('shop.delivery')}: {product.deliveryDays} {t('shop.days')}</span>
                {product.stock > 0 ? (
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-medium">{t('shop.inStock')}</span>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-destructive/90 text-destructive-foreground text-xs font-medium">{t('shop.outOfStock')}</span>
                )}
              </div>
              <Button variant="hero" size="lg" disabled={product.stock === 0}>
                {product.stock === 0 ? (language === 'ar' ? 'غير متوفر' : 'Out of Stock') : (language === 'ar' ? 'أضف إلى السلة' : 'Add to Cart')}
              </Button>
              <Link to="/shop" className="mt-4 text-primary underline text-sm">{language === 'ar' ? 'العودة للمتجر' : 'Back to Shop'}</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetails;
