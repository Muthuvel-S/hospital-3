import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-emerald-glow opacity-45" />

      <div className="container-luxury relative z-10 pt-16 pb-10 sm:pt-20">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Link to="/" className="mb-5 inline-flex items-center gap-3.5">
              <BrandMark className="h-11 w-11" light />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.05em] text-white">
                  {lang === 'en' ? SITE_CONFIG.brandName : SITE_CONFIG.brandNameTa}
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  {lang === 'en' ? SITE_CONFIG.tagline : SITE_CONFIG.taglineTa}
                </p>
              </div>
            </Link>
            <p className="max-w-xl text-sm leading-relaxed text-white/75">
              Airy five-star wellness hospitality, calm family care, and modern multispeciality excellence under one sunlit roof.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="mb-2.5 text-[11px] uppercase tracking-[0.22em] text-gold-light">
              Health Letters & Seasonal Wellness
            </p>
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-2xl border border-gold-light/35 bg-white/10 p-3.5 text-sm text-white">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-light" />
                <span>Thank you — demo subscription saved locally.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 rounded-full border border-white/25 bg-white/10 p-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email for wellness notes"
                  className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/55 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-950 transition-colors hover:bg-gold-light"
                >
                  <span>Join</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 font-serif text-lg text-gold-light">Institution</h3>
            <ul className="space-y-2 text-sm text-white/78">
              {[
                { label: t.nav.ourStory, to: '/our-story' },
                { label: t.nav.visionMission, to: '/vision-mission' },
                { label: t.nav.management, to: '/management' },
                { label: t.nav.newsEvents, to: '/news-events' },
                { label: t.nav.careers, to: '/careers' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-gold hover:text-gold-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-gold-light">Clinical Care</h3>
            <ul className="space-y-2 text-sm text-white/78">
              {[
                { label: t.nav.departments, to: '/departments' },
                { label: t.nav.specialists, to: '/specialists' },
                { label: t.nav.maternity, to: '/maternity-care' },
                { label: t.nav.healthPackages, to: '/health-packages' },
                { label: t.nav.bookAppointment, to: '/book-appointment' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-gold hover:text-gold-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-gold-light">Campus & Guide</h3>
            <ul className="space-y-2 text-sm text-white/78">
              {[
                { label: t.nav.virtualTour, to: '/virtual-tour' },
                { label: t.nav.rooms, to: '/rooms' },
                { label: t.nav.patientInfo, to: '/patient-information' },
                { label: t.nav.insurance, to: '/insurance' },
                { label: t.nav.gallery, to: '/gallery' },
                { label: t.nav.patientStories, to: '/patient-stories' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-gold hover:text-gold-light">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg text-gold-light">Visit & Reach</h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>{SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <div>
                  <a href={SITE_CONFIG.contact.phoneHref} className="block hover:text-gold-light">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <span className="text-xs text-gold-light/90">
                    24×7 Emergency: {SITE_CONFIG.contact.emergencyDisplay}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="break-all hover:text-gold-light">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-gold-light hover:text-white">
              <span>Directions & Enquiries</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="pointer-events-none select-none overflow-hidden border-t border-white/10 pt-6 pb-4 text-center">
          <p className="font-serif text-[clamp(2rem,8vw,6.8rem)] leading-none tracking-[0.06em] text-white/[0.06]">
            SRI RAJALAKSMI
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center text-xs text-white/60 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t.common.rightsReserved}</p>
          <p className="max-w-lg text-[11px] text-gold-light/80">{t.common.sampleDataFooter}</p>
        </div>
      </div>
    </footer>
  );
}
