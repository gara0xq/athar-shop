import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Filter, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/layout/Layout';
import { toast } from 'sonner';
import { fetchAllProducts, Product } from '@/lib/productController';

const Shop: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { addItem } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<'Both' | 'Concrete' | 'Candles'>('Both');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const productsData = await fetchAllProducts();
        setProducts(productsData);
      } catch (err) {
        console.error('Error loading products:', err);
        setError('Failed to load products. Please try again.');
        toast.error(language === 'ar' ? 'فشل تحميل المنتجات' : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [language]);

  useEffect(() => {
    if (categoryFilter === 'Both') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase()));
    }
  }, [products, categoryFilter]);

  const navigate = useNavigate();

  const handleProductClick = (id: string) => {
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (product: Product) => {
    if (product.stock === 0) return;
    
    addItem({
      id: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: product.price,
      quantity: 1,
      image: product.image,
      isCustom: false,
    });
    
    toast.success(language === 'ar' ? 'تمت الإضافة للسلة' : 'Added to cart');
  };

  return (
    <Layout>
      {/* Header */}
      <section className="athar-section pb-8">
        <div className="athar-container">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary mb-2">{t('shop.readyMade')}</p>
            <h1 className="font-serif text-4xl font-bold md:text-5xl mb-4">
              {t('shop.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover our collection of handcrafted concrete pieces. Each item is made with care and ready to ship within 2 days.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mt-8 items-center">
            <div className="flex bg-muted rounded-full p-1 shadow-sm">
              <button
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${categoryFilter === 'Concrete' ? 'bg-primary text-white' : 'text-primary'}`}
                onClick={() => setCategoryFilter('Concrete')}
              >
                {language === 'ar' ? 'خرسانة' : 'Concrete'}
              </button>
              <button
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${categoryFilter === 'Candles' ? 'bg-primary text-white' : 'text-primary'}`}
                onClick={() => setCategoryFilter('Candles')}
              >
                {language === 'ar' ? 'شموع' : 'Candles'}
              </button>
              <button
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${categoryFilter === 'Both' ? 'bg-primary text-white' : 'text-primary'}`}
                onClick={() => setCategoryFilter('Both')}
              >
                {language === 'ar' ? 'الكل' : 'Both'}
              </button>
            </div>
            {/* <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              {t('shop.filter')}
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowUpDown className="h-4 w-4" />
              {t('shop.sort')}
            </Button> */}
            <Link to="/customize">
              <Button variant="glass" size="sm">
                {t('shop.custom')} →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-16">
        <div className="athar-container">
          {loading && (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-4">
                  <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="text-muted-foreground">
                  {language === 'ar' ? 'جاري تحميل المنتجات...' : 'Loading products...'}
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive mb-8">
              <p className="font-medium">{error}</p>
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="flex items-center justify-center py-16">
              <p className="text-muted-foreground">
                {language === 'ar' ? 'لا توجد منتجات متاحة حالياً' : 'No products available'}
              </p>
            </div>
          )}

          {!loading && filteredProducts.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <article
                  key={product.id}
                  className="group athar-card overflow-hidden animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => handleProductClick(product.id)}
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-muted">
                    <img
                      src={product.image}
                      alt={isRTL ? product.nameAr : product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Stock badge */}
                    {product.stock === 0 ? (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-destructive/90 text-destructive-foreground text-xs font-medium">
                        {t('shop.outOfStock')}
                      </div>
                    ) : product.stock <= 3 ? (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                        Only {product.stock} left
                      </div>
                    ) : null}
                    {/* Quick add button */}
                    {product.stock > 0 && (
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                        <Button 
                          variant="glass" 
                          className="w-full"
                          onClick={e => { e.stopPropagation(); handleAddToCart(product); }}
                        >
                          {t('shop.addToCart')}
                        </Button>
                      </div>
                    )}
                  </div>
                  {/* Info */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-primary uppercase tracking-wider">
                        {product.category}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t('shop.delivery')}: {product.deliveryDays} {t('shop.days')}
                      </p>
                    </div>
                    <h3 className="font-medium text-lg">
                      {isRTL ? product.nameAr : product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-primary">
                        {product.price} {t('currency')}
                      </p>
                      {product.stock > 0 && (
                        <p className="text-xs text-muted-foreground">
                          {t('shop.inStock')}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
