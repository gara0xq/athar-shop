import React, { useState, useMemo } from 'react';
import { Check, Flame, Droplets, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import Layout from '@/components/layout/Layout';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// Shape options
const shapes = [
  { id: 'hexagon', name: 'Hexagon', nameAr: 'سداسي', price: 0, icon: '⬡' },
  { id: 'cube', name: 'Cube', nameAr: 'مكعب', price: 20, icon: '▢' },
  { id: 'cylinder', name: 'Cylinder', nameAr: 'أسطوانة', price: 30, icon: '○' },
  { id: 'pyramid', name: 'Pyramid', nameAr: 'هرم', price: 50, icon: '△' },
  { id: 'wave', name: 'Wave', nameAr: 'موج', price: 80, icon: '∿' },
  { id: 'geometric', name: 'Geometric', nameAr: 'هندسي', price: 100, icon: '◇' },
  { id: 'organic', name: 'Organic', nameAr: 'عضوي', price: 120, icon: '◠' },
  { id: 'minimal', name: 'Minimal', nameAr: 'بسيط', price: 0, icon: '—' },
];

// Color options
const colors = [
  { id: 'charcoal', name: 'Charcoal', nameAr: 'فحمي', hex: '#2D2D2D', price: 0 },
  { id: 'warm-grey', name: 'Warm Grey', nameAr: 'رمادي دافئ', hex: '#8B8178', price: 0 },
  { id: 'sage', name: 'Sage', nameAr: 'أخضر مريمية', hex: '#9CAF88', price: 30 },
  { id: 'terracotta', name: 'Terracotta', nameAr: 'تراكوتا', hex: '#C67B5C', price: 30 },
  { id: 'cream', name: 'Cream', nameAr: 'كريمي', hex: '#F5F0E8', price: 20 },
  { id: 'navy', name: 'Navy', nameAr: 'كحلي', hex: '#1E3A5F', price: 40 },
  { id: 'blush', name: 'Blush', nameAr: 'وردي', hex: '#E8C4C4', price: 40 },
];

// Scent options
const scents = [
  { id: 'lavender', name: 'Lavender', nameAr: 'لافندر', price: 50 },
  { id: 'vanilla', name: 'Vanilla', nameAr: 'فانيلا', price: 50 },
  { id: 'sandalwood', name: 'Sandalwood', nameAr: 'خشب الصندل', price: 70 },
  { id: 'jasmine', name: 'Jasmine', nameAr: 'ياسمين', price: 60 },
  { id: 'amber', name: 'Amber', nameAr: 'عنبر', price: 80 },
  { id: 'cedar', name: 'Cedar', nameAr: 'خشب الأرز', price: 70 },
  { id: 'rose', name: 'Rose', nameAr: 'ورد', price: 90 },
  { id: 'oud', name: 'Oud', nameAr: 'عود', price: 120 },
];

const Customize: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { addItem } = useCart();

  const [selectedShape, setSelectedShape] = useState(shapes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [hasCandle, setHasCandle] = useState(false);
  const [selectedScent, setSelectedScent] = useState<typeof scents[0] | null>(null);

  const basePrice = 200;
  const candlePrice = 100;

  const totalPrice = useMemo(() => {
    let total = basePrice;
    total += selectedShape.price;
    total += selectedColor.price;
    if (hasCandle) {
      total += candlePrice;
      if (selectedScent) {
        total += selectedScent.price;
      }
    }
    return total;
  }, [selectedShape, selectedColor, hasCandle, selectedScent]);

  const handleAddToCart = () => {
    const customId = `custom-${Date.now()}`;
    addItem({
      id: customId,
      name: `Custom ${selectedShape.name} in ${selectedColor.name}`,
      nameAr: `${selectedShape.nameAr} مخصص بلون ${selectedColor.nameAr}`,
      price: totalPrice,
      quantity: 1,
      image: '',
      isCustom: true,
      customDetails: {
        shape: selectedShape.name,
        color: selectedColor.name,
        hasCandle,
        scent: selectedScent?.name,
      },
    });
    toast.success(language === 'ar' ? 'تمت الإضافة للسلة' : 'Custom piece added to cart!');
  };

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
                  style={{ backgroundColor: selectedColor.hex }}
                >
                  {/* Shape visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-[200px] opacity-30 transition-transform duration-500 hover:scale-110">
                      {selectedShape.icon}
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
                      {isRTL ? selectedShape.nameAr : selectedShape.name}
                    </div>
                    {hasCandle && selectedScent && (
                      <div className="px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm text-sm font-medium flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-primary" />
                        {isRTL ? selectedScent.nameAr : selectedScent.name}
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
                    {selectedShape.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shape: {isRTL ? selectedShape.nameAr : selectedShape.name}</span>
                        <span>+{selectedShape.price} {t('currency')}</span>
                      </div>
                    )}
                    {selectedColor.price > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Color: {isRTL ? selectedColor.nameAr : selectedColor.name}</span>
                        <span>+{selectedColor.price} {t('currency')}</span>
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
                        <span className="text-muted-foreground">Scent: {isRTL ? selectedScent.nameAr : selectedScent.name}</span>
                        <span>+{selectedScent.price} {t('currency')}</span>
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
                  {shapes.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => setSelectedShape(shape)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all text-center hover:border-primary/50",
                        selectedShape.id === shape.id
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card"
                      )}
                    >
                      <div className="text-2xl mb-2">{shape.icon}</div>
                      <div className="text-xs font-medium truncate">
                        {isRTL ? shape.nameAr : shape.name}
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
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "relative h-14 w-14 rounded-full border-4 transition-all hover:scale-110",
                        selectedColor.id === color.id
                          ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={isRTL ? color.nameAr : color.name}
                    >
                      {selectedColor.id === color.id && (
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
                  Selected: {isRTL ? selectedColor.nameAr : selectedColor.name}
                  {selectedColor.price > 0 && ` (+${selectedColor.price} ${t('currency')})`}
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
                    {scents.map((scent) => (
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
                            {isRTL ? scent.nameAr : scent.name}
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
                  disabled={hasCandle && !selectedScent}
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
