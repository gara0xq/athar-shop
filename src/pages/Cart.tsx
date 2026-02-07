import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/layout/Layout';
import { cn } from '@/lib/utils';

const Cart: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  const shippingCost = 50; // Cairo/Giza default

  if (items.length === 0) {
    return (
      <Layout>
        <section className="athar-section">
          <div className="athar-container">
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mb-6" />
              <h1 className="font-serif text-3xl font-bold mb-4">
                {language === 'ar' ? 'سلتك فارغة' : 'Your cart is empty'}
              </h1>
              <p className="text-muted-foreground mb-8">
                {language === 'ar' 
                  ? 'ابدأ بإضافة بعض القطع الجميلة' 
                  : 'Start adding some beautiful pieces'}
              </p>
              <div className="flex gap-4">
                <Link to="/shop">
                  <Button variant="hero" size="lg">
                    {t('nav.shop')}
                  </Button>
                </Link>
                <Link to="/customize">
                  <Button variant="outline" size="lg">
                    {t('nav.customize')}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="athar-section">
        <div className="athar-container">
          <h1 className="font-serif text-4xl font-bold mb-8">{t('nav.cart')}</h1>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="athar-card flex gap-4"
                >
                  {/* Image */}
                  <div className="h-24 w-24 rounded-xl bg-muted flex-shrink-0 overflow-hidden">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                        {item.isCustom ? '🎨' : '📦'}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-medium truncate">
                          {isRTL ? item.nameAr : item.name}
                        </h3>
                        {item.isCustom && item.customDetails && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.customDetails.shape} • {item.customDetails.color}
                            {item.customDetails.hasCandle && ` • ${item.customDetails.scent}`}
                          </p>
                        )}
                        {item.isCustom && (
                          <span className="inline-block mt-2 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                            Custom • 7 days
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-primary whitespace-nowrap">
                        {item.price * item.quantity} {t('currency')}
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.isCustom}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="athar-card sticky top-24">
                <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{totalPrice} {t('currency')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping (Cairo/Giza)</span>
                    <span>{shippingCost} {t('currency')}</span>
                  </div>
                  <div className="pt-3 border-t border-border flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">{totalPrice + shippingCost} {t('currency')}</span>
                  </div>
                </div>

                {/* Has custom items notice */}
                {items.some(i => i.isCustom) && (
                  <div className="mt-4 p-3 rounded-xl bg-primary/10 text-sm">
                    <p className="text-primary font-medium mb-1">Deposit Required</p>
                    <p className="text-muted-foreground">
                      Custom items require a deposit upon checkout.
                    </p>
                  </div>
                )}

                <Button variant="hero" size="lg" className="w-full mt-6">
                  Proceed to Checkout
                  <ArrowRight className={cn("h-5 w-5", isRTL && "rotate-180")} />
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  {t('shipping.metro')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
