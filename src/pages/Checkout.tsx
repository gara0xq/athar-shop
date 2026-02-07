import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import EgyptGovernorateSelect, { getDeliveryPrice } from '@/components/ui/EgyptGovernorateSelect';
import PaymentMethodBox from '@/components/ui/PaymentMethodBox';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { GOVERNORATES } from '@/components/ui/EgyptGovernorateSelect';
import { createOrder } from '@/lib/orderController';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { language } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    government: '',
    location: '',
    payment: 'cash',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const selectedGov = GOVERNORATES.find(g => g.id === form.government) || null;
      const delivery = selectedGov ? selectedGov.price : 0;
      const payload = {
        customer: {
          name: form.name,
          phone: form.phone,
          address: form.location,
          governorate: selectedGov
            ? { id: selectedGov.id, nameEn: selectedGov.nameEn, nameAr: selectedGov.nameAr }
            : null,
        },
        payment: form.payment,
        items: items.map(i => ({
          id: i.id,
          name: i.name,
          nameAr: i.nameAr,
          price: i.price,
          quantity: i.quantity,
          isCustom: i.isCustom,
          customDetails: i.customDetails || null,
        })),
        subtotal: totalPrice,
        delivery,
        total: totalPrice + delivery,
        status: 'pending',
      };

      const id = await createOrder(payload as any);
      if (!id) throw new Error('Failed to create order');

      // clear cart and reset form
      clearCart();
      setForm({ name: '', phone: '', government: '', location: '', payment: 'cash' });

      toast({
        title: language === 'ar' ? 'تم إرسال الطلب' : 'Order Submitted',
        description: language === 'ar' ? `تم استلام طلبك` : `Thanks — your order has been received.`,
      });

      console.log('Order saved with id:', id);

      // navigate back to main screen
      navigate('/');
    } catch (err) {
      console.error('Error saving order:', err);
      toast({
        title: language === 'ar' ? 'خطأ في إرسال الطلب' : 'Order Error',
        description: language === 'ar' ? 'حاول مرة أخرى لاحقاً.' : 'There was an error submitting your order. Please try again.',
      });
    }
  };

  const { items, totalPrice, clearCart } = useCart();
  const deliveryPrice = getDeliveryPrice(form.government);
  const grandTotal = totalPrice + deliveryPrice;

  return (
    <Layout>
      <section className="athar-section overflow-hidden bg-gradient-to-br from-background to-primary/5">
        <div className="athar-container flex-1 ">
          <div className="grid gap-8 md:grid-cols-2 w-full">
            {/* Form */}
            <div>
              <div className="athar-card p-8 rounded-2xl shadow-xl border border-border bg-background/90">
                <h1 className="font-serif text-4xl font-bold mb-6 text-primary">
                  {language === 'ar' ? 'إتمام الشراء' : 'Checkout'}
                </h1>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-muted-foreground">
                      {language === 'ar' ? 'الاسم' : 'Name'}
                    </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="athar-input w-full rounded-lg border border-border bg-muted/10 text-primary focus:ring-primary focus:border-primary shadow-sm placeholder:text-muted-foreground px-4 py-3"
                        placeholder={language === 'ar' ? 'اسمك' : 'Your name'}
                      />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-muted-foreground">
                      {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                    </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="athar-input w-full rounded-lg border border-border bg-muted/10 text-primary focus:ring-primary focus:border-primary shadow-sm placeholder:text-muted-foreground px-4 py-3"
                        placeholder={language === 'ar' ? 'رقم هاتفك' : 'Your phone number'}
                      />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-muted-foreground">
                      {language === 'ar' ? 'المحافظة' : 'Governorate'}
                    </label>
                    <EgyptGovernorateSelect
                      value={form.government}
                      onChange={handleChange}
                      required
                      language={language}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-muted-foreground">
                      {language === 'ar' ? 'العنوان' : 'Adress'}
                    </label>
                      <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        required
                        className="athar-input w-full rounded-lg border border-border bg-muted/10 text-primary focus:ring-primary focus:border-primary shadow-sm placeholder:text-muted-foreground px-4 py-3"
                        placeholder={language === 'ar' ? 'ضع عنوانك' : 'Enter your address'}
                      />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-muted-foreground mb-2">
                      {language === 'ar' ? 'طريقة الدفع' : 'Payment Method'}
                    </label>
                    <div className="flex flex-wrap gap-4">
                      <PaymentMethodBox
                        value="cash"
                        label={language === 'ar' ? 'الدفع عند الاستلام' : 'Cash on Delivery'}
                        selected={form.payment === 'cash'}
                        onSelect={val => setForm({ ...form, payment: val })}
                      />
                      {/* additional payment options can be added here */}
                      {/* Add more payment methods here if needed */}
                    </div>
                  </div>
                  <hr className="my-6 border-border" />
                  <Button variant="hero" size="lg" className="w-full mt-2 shadow-lg" type="submit">
                    {language === 'ar' ? 'إرسال الطلب' : 'Submit Order'}
                  </Button>
                </form>
              </div>
            </div>
            {/* Summary */}
            <div>
              <div className="athar-card p-8 rounded-2xl shadow-xl border border-border bg-background/90">
                <h2 className="font-semibold text-2xl mb-6 text-primary">{language === 'ar' ? 'ملخص الطلب' : 'Order Summary'}</h2>
                <ul className="divide-y divide-border mb-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between py-3 text-base">
                      <span className="font-medium text-muted-foreground">{language == "ar" ? item.nameAr : item.name}</span>
                      <span className="text-primary font-semibold">{item.price} x {item.quantity}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between py-3 text-base">
                  <span className="font-medium text-muted-foreground">{language === 'ar' ? 'رسوم التوصيل' : 'Delivery'}</span>
                  <span className="text-primary font-semibold">{deliveryPrice} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
                </div>
                <div className="flex justify-between font-bold text-xl">
                  <span>{language === 'ar' ? 'الإجمالي الكلي' : 'Grand Total'}</span>
                  <span className="text-primary">{grandTotal} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Checkout;
