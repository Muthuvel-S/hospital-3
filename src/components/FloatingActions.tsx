import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingActions() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-pearl/95 text-emerald-950 shadow-soft backdrop-blur-md transition-colors hover:bg-emerald-900 hover:text-ivory"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label={`${t.common.callNow}: ${SITE_CONFIG.contact.phoneDisplay}`}
        className="group flex h-11 items-center gap-2 rounded-full border border-emerald-900/15 bg-emerald-900 px-3.5 text-white shadow-luxury transition-all duration-200 hover:bg-emerald-800 hover:-translate-y-0.5"
      >
        <Phone className="h-4 w-4 text-gold-light" />
        <span className="hidden text-xs font-semibold sm:inline">{t.common.callNow}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsapp}
        className="group flex h-11 items-center gap-2 rounded-full bg-emerald-700 px-3.5 text-white shadow-luxury ring-1 ring-white/40 transition-all duration-200 hover:bg-emerald-600 hover:-translate-y-0.5"
      >
        <MessageCircle className="h-4 w-4 text-gold-pale" />
        <span className="hidden text-xs font-medium tracking-wide sm:inline">{t.common.whatsapp}</span>
      </a>
    </div>
  );
}
