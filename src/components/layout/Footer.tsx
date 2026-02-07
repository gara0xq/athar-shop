import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="athar-container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-serif font-bold">
              <img src="src\assets\logo.png" alt="" width="70"/>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t('footer.quickLinks')}</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.shop')}
              </Link>
              <Link to="/customize" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.customize')}
              </Link>
              
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t('footer.support')}</h4>
            <nav className="flex flex-col gap-2">
              {/* <Link to="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.faq')}
              </Link>
              <Link to="/track" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.track')}
              </Link> */}
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t('footer.followUs')}</h4>
            <div className="flex gap-3">
              <a 
                href="https://www.instagram.com/atharconcret"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61585631267848" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/+201098372126" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Athar Studio. {t('footer.rights')}
          </p>
          {/* <div className="flex gap-4 text-sm text-muted-foreground">
            <span>{t('shipping.cairo')}</span>
            <span className="hidden md:inline">•</span>
            <span>{t('shipping.metro')}</span>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
