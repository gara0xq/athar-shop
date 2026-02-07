import React, { useState, useMemo, useEffect } from 'react';
import { Check, Flame, Droplets, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/layout/Layout';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import customizationController from '@/lib/customizationController';

const Customize: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { addItem } = useCart();

  const [availableShapes, setAvailableShapes] = useState<any[]>([]);
  const [availableColors, setAvailableColors] = useState<any[]>([]);
  const [availableScents, setAvailableScents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedShape, setSelectedShape] = useState<any>(null);
  const [selectedColor, setSelectedColor] = useState<any>(null);
  const [hasCandle, setHasCandle] = useState(false);
  const [selectedScent, setSelectedScent] = useState<any | null>(null);

  const basePrice = 200;
  const candlePrice = 100;

  const totalPrice = useMemo(() => {
    if (!selectedShape || !selectedColor) return basePrice;
    let total = basePrice;
    total += selectedShape?.price || 0;
    total += selectedColor?.price || 0;
    if (hasCandle) {
      total += candlePrice;
      if (selectedScent) {
        total += selectedScent?.price || 0;
      }
    }
    return total;
  }, [selectedShape, selectedColor, hasCandle, selectedScent]);

  const handleAddToCart = () => {
    const customId = `custom-${Date.now()}`;
    addItem({
      id: customId,
      name: `Custom ${selectedShape?.labelEn || selectedShape?.nameEn || selectedShape?.name || ''} in ${selectedColor?.labelEn || selectedColor?.nameEn || selectedColor?.name || ''}`,
      nameAr: `${selectedShape?.labelAr || selectedShape?.nameAr || selectedShape?.name || ''} مخصص بلون ${selectedColor?.labelAr || selectedColor?.nameAr || selectedColor?.name || ''}`,
      price: totalPrice,
      quantity: 1,
      image: '',
      isCustom: true,
      customDetails: {
        shape: selectedShape?.labelEn || selectedShape?.nameEn || selectedShape?.name || '',
        color: selectedColor?.labelEn || selectedColor?.nameEn || selectedColor?.name || '',
        hasCandle,
        scent: selectedScent?.labelEn || selectedScent?.nameEn || selectedScent?.name || undefined,
      },
    });
    toast.success(language === 'ar' ? 'تمت الإضافة للسلة' : 'Custom piece added to cart!');
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setIsLoading(true);
        const all = await customizationController.getAllCustomizations();
        if (!mounted) return;
        // Normalize to expected fields used by UI
        const mapShape = (s: any) => ({ id: s.id, labelEn: s.labelEn || s.nameEn || s.name, labelAr: s.labelAr || s.nameAr || s.name, price: s.price || 0, icon: s.metadata?.icon || '⬡' });
        const mapColor = (c: any) => ({ id: c.id, labelEn: c.labelEn || c.nameEn || c.name, labelAr: c.labelAr || c.nameAr || c.name, price: c.price || 0, hex: c.metadata?.hex || '#F3F4F6' });
        const mapScent = (c: any) => ({ id: c.id, labelEn: c.labelEn || c.nameEn || c.name, labelAr: c.labelAr || c.nameAr || c.name, price: c.price || 0 });

        const shapes = (all.shapes || []).map(mapShape);
        const colors = (all.colors || []).map(mapColor);
        const scents = (all.scents || []).map(mapScent);

        setAvailableShapes(shapes);
        setAvailableColors(colors);
        setAvailableScents(scents);

        // set defaults
        setSelectedShape(shapes[0] || null);
        setSelectedColor(colors[0] || null);
        setSelectedScent(scents[0] || null);
      } catch (err) {
        console.error('Failed to load customizations', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => { mounted = false };
  }, []);

  if (isLoading) {
    return (
      <Layout>
        <section className="athar-section flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="inline-block">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
            <p className="mt-6 text-lg text-muted-foreground font-medium">
              {language === 'ar' ? 'جاري تحميل الخيارات...' : 'Loading customization options...'}
            </p>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="athar-section">
        <div className="athar-container">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Preview Panel */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-24">
                {/* Live Preview */}
                <div 
                  className="aspect-square rounded-3xl relative overflow-hidden transition-all duration-500"
                  style={{ backgroundColor: selectedColor?.hex }}
                >
                  {/* Shape visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-[200px] opacity-30 transition-transform duration-500 hover:scale-110">
                      {selectedShape?.icon}
                    </div>
                  </div>
                  
                  {/* Candle glow effect */}
                  {hasCandle && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-32 h-32 rounded-full bg-yellow-500/30 blur-3xl animate-pulse-glow" />
                      <Flame className="absolute h-12 w-12 text-orange-400 animate-float" />
                    </div>
                  )}

                  {/* Shape name badge */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                    <div className="px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm text-sm font-medium">
                      {isRTL ? selectedShape?.labelAr : selectedShape?.labelEn}
                    </div>
                    {hasCandle && selectedScent && (
                      <div className="px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm text-sm font-medium flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-primary" />
                        {isRTL ? selectedScent?.labelAr : selectedScent?.labelEn}
                      </div>
                    )}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="mt-6 p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Info className="h-4 w-4 text-primary" />
                    Price Breakdown
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base price</span>
                      <span>{basePrice} {t('currency')}</span>
                    </div>
                    {selectedShape?.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shape: {isRTL ? selectedShape?.labelAr : selectedShape?.labelEn}</span>
                        <span>+{selectedShape?.price} {t('currency')}</span>
                      </div>
                    )}
                    {selectedColor?.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Color: {isRTL ? selectedColor?.labelAr : selectedColor?.labelEn}</span>
                        <span>+{selectedColor?.price} {t('currency')}</span>
                      </div>
                    )}
                    {hasCandle && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Candle</span>
                        <span>+{candlePrice} {t('currency')}</span>
                      </div>
                    )}
                    {hasCandle && selectedScent && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Scent: {isRTL ? selectedScent?.labelAr : selectedScent?.labelEn}</span>
                        <span>+{selectedScent?.price} {t('currency')}</span>
                      </div>
                    )}
                    <div className="pt-3 mt-3 border-t border-border flex justify-between font-bold text-lg">
                      <span>{t('customize.price')}</span>
                      <span className="text-primary">{totalPrice} {t('currency')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customization Options */}
            <div className="order-1 lg:order-2 space-y-8">
              {/* Header */}
              <div>
                <p className="text-sm font-medium text-primary mb-2">{t('customize.delivery')}</p>
                <h1 className="font-serif text-4xl font-bold md:text-5xl mb-4">
                  {t('customize.title')}
                </h1>
                <p className="text-muted-foreground">
                  Design your unique piece step by step. Watch it come to life in real-time.
                </p>
              </div>

              {/* Step 1: Shape */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    1
                  </div>
                  <h2 className="font-semibold text-lg">{t('customize.shape')}</h2>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {availableShapes.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => setSelectedShape(shape)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all text-center hover:border-primary/50",
                        selectedShape?.id === shape.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card"
                      )}
                    >
                      <div className="text-2xl mb-2">{shape.icon}</div>
                      <div className="text-xs font-medium truncate">
                        {isRTL ? shape.labelAr : shape.labelEn}
                      </div>
                      {shape.price > 0 && (
                        <div className="text-xs text-primary mt-1">+{shape.price}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Color */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    2
                  </div>
                  <h2 className="font-semibold text-lg">{t('customize.color')}</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {availableColors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "relative h-14 w-14 rounded-full border-4 transition-all hover:scale-110",
                        selectedColor?.id === color.id
                          ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={isRTL ? color.labelAr : color.labelEn}
                    >
                      {selectedColor?.id === color.id && (
                        <Check className={cn(
                          "absolute inset-0 m-auto h-6 w-6",
                          ['cream', 'warm-grey', 'blush'].includes(color.id) 
                            ? "text-foreground" 
                            : "text-white"
                        )} />
                      )}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Selected: {isRTL ? selectedColor?.labelAr : selectedColor?.labelEn}
                  {selectedColor?.price > 0 && ` (+${selectedColor.price} ${t('currency')})`}
                </p>
              </div>

              {/* Step 3: Candle */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                    3
                  </div>
                  <h2 className="font-semibold text-lg">{t('customize.candle')}</h2>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setHasCandle(false);
                      setSelectedScent(null);
                    }}
                    className={cn(
                      "flex-1 p-4 rounded-xl border-2 transition-all",
                      !hasCandle
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/50"
                    )}
                  >
                    <div className="text-2xl mb-2">🪴</div>
                    <div className="font-medium">Without Candle</div>
                  </button>
                  <button
                    onClick={() => setHasCandle(true)}
                    className={cn(
                      "flex-1 p-4 rounded-xl border-2 transition-all",
                      hasCandle
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/50"
                    )}
                  >
                    <div className="text-2xl mb-2">🕯️</div>
                    <div className="font-medium">With Candle</div>
                    <div className="text-xs text-primary mt-1">+{candlePrice} {t('currency')}</div>
                  </button>
                </div>
              </div>

              {/* Step 4: Scent (if candle selected) */}
              {hasCandle && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      4
                    </div>
                    <h2 className="font-semibold text-lg">{t('customize.scent')}</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {availableScents.map((scent) => (
                      <button
                        key={scent.id}
                        onClick={() => setSelectedScent(scent)}
                        className={cn(
                          "p-3 rounded-xl border-2 transition-all text-left",
                          selectedScent?.id === scent.id
                            ? "border-primary bg-primary/10"
                            : "border-border bg-card hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">
                            {isRTL ? scent.labelAr : scent.labelEn}
                          </span>
                          <span className="text-xs text-primary">+{scent.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Add to Cart */}
              <div className="pt-6 border-t border-border space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    {t('customize.depositRequired')}
                  </span>
                  <span>{t('customize.delivery')}</span>
                </div>
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!selectedShape || !selectedColor || (hasCandle && !selectedScent)}
                >
                  {t('customize.addToCart')} — {totalPrice} {t('currency')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Customize;
