import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { sendMail, MailModel } from '@/lib/mailController';

const Contact: React.FC = () => {
  const { language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const date =new Date().toLocaleString('en-US', { timeZone: 'Africa/Cairo'})
;
      const mailData: MailModel = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        subject: formData.get('subject') as string,
        description: formData.get('description') as string,
        createdAt: date
      };
      
      const sent = await sendMail(mailData)
      
      if(sent == true){
        toast.success(language === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Message sent successfully!');
        form.reset();
      }
      else
        toast.error(language === 'ar' ? 'حدث خطأ أثناء الإرسال' : 'Error sending message');
      
      
    } catch (error) {
      toast.error(language === 'ar' ? 'حدث خطأ أثناء الإرسال' : 'Error sending message');
      console.error(error);
    }
  };

  return (
    <Layout>
      <section className="athar-section">
        <div className="athar-container">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-medium text-primary mb-2">
              {language === 'ar' ? 'تواصل معنا' : 'Get in Touch'}
            </p>
            <h1 className="font-serif text-4xl font-bold md:text-5xl mb-4">
              {language === 'ar' ? 'نحب أن نسمع منك' : "We'd Love to Hear From You"}
            </h1>
            <p className="text-lg text-muted-foreground">
              {language === 'ar' 
                ? 'لديك سؤال أو استفسار؟ راسلنا وسنرد عليك في أقرب وقت.'
                : 'Have a question or inquiry? Send us a message and we\'ll get back to you soon.'}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="athar-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {language === 'ar' ? 'الاسم' : 'Name'}
                    </label>
                    <Input name="name" placeholder={language === 'ar' ? 'اسمك' : 'Your name'} required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <Input name="email" type="email" placeholder="email@example.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === 'ar' ? 'الموضوع' : 'Subject'}
                  </label>
                  <Input name="subject" placeholder={language === 'ar' ? 'موضوع الرسالة' : 'Message subject'} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === 'ar' ? 'الرسالة' : 'Message'}
                  </label>
                  <Textarea 
                    name="description"
                    placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'} 
                    rows={5}
                    required 
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="athar-card flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </h3>
                  <a
                    href="mailto:athar.concrete@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    athar.concrete@gmail.com
                  </a>
                </div>
              </div>

              <div className="athar-card flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'ar' ? 'الهاتف' : 'Phone'}
                  </h3>
                  <a
                    href="tel:+201116451639"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +20 111 645 1639
                  </a>
                </div>
              </div>
              <div className="athar-card flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'ar' ? 'واتساب' : 'Whatsapp'}
                  </h3>
                  <a
                    href="https://wa.me/+201098372126" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +20 109 837 2126
                  </a>
                </div>
              </div>

              {/* <div className="athar-card flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'ar' ? 'الموقع' : 'Location'}
                  </h3>
                  <p className="text-muted-foreground">
                    {language === 'ar' ? 'القاهرة، مصر' : 'Cairo, Egypt'}
                  </p>
                </div>
              </div> */}
{/* 
              <div className="athar-card flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">
                    {language === 'ar' ? 'ساعات العمل' : 'Working Hours'}
                  </h3>
                  <p className="text-muted-foreground">
                    {language === 'ar' 
                      ? 'السبت - الخميس: 10 صباحاً - 8 مساءً'
                      : 'Sat - Thu: 10 AM - 8 PM'}
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
