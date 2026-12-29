import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { LUXURY_EASE } from './MotionPrimitives';

interface NavGroup {
  labelKey: 'about' | 'care' | 'campus' | 'patients';
  items: { labelKey: keyof ReturnType<typeof useLanguage>['t']['nav']; to: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    labelKey: 'about',
    items: [
      { labelKey: 'ourStory', to: '/our-story' },
      { labelKey: 'visionMission', to: '/vision-mission' },
      { labelKey: 'management', to: '/management' },
      { labelKey: 'newsEvents', to: '/news-events' },
      { labelKey: 'careers', to: '/careers' },
    ],
  },
  {
    labelKey: 'care',
    items: [
      { labelKey: 'departments', to: '/departments' },
      { labelKey: 'specialists', to: '/specialists' },
      { labelKey: 'maternity', to: '/maternity-care' },
      { labelKey: 'healthPackages', to: '/health-packages' },
    ],
  },
  {
    labelKey: 'campus',
    items: [
      { labelKey: 'virtualTour', to: '/virtual-tour' },
      { labelKey: 'rooms', to: '/rooms' },
      { labelKey: 'gallery', to: '/gallery' },
    ],
  },
  {
    labelKey: 'patients',
    items: [
      { labelKey: 'patientInfo', to: '/patient-information' },
      { labelKey: 'insurance', to: '/insurance' },
      { labelKey: 'patientStories', to: '/patient-stories' },
    ],
  },
];

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('care');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  // Crisp airy white header at all times for instant readability & spa feel
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 transition-shadow duration-300 backdrop-blur-md ${
        scrolled ? 'border-emerald-900/12 shadow-soft' : 'border-emerald-900/8'
      }`}
    >
      {/* Slim airy utility bar */}
      <div className="hidden border-b border-emerald-900/10 bg-emerald-50 text-emerald-900 lg:block">
        <div className="container-luxury flex h-8 items-center justify-between text-[11px] tracking-[0.12em]">
          <span className="font-medium uppercase text-emerald-800">{t.nav.sampleNotice}</span>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.contact.emergencyHref}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-900 transition-colors hover:text-emerald-700"
            >
              <Phone className="h-3 w-3 text-emerald-700" />
              <span>{t.nav.emergency}: {SITE_CONFIG.contact.emergencyDisplay}</span>
            </a>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/25 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-900 transition-colors hover:bg-emerald-900 hover:text-white"
              aria-label="Switch language between English and Tamil"
            >
              <Globe className="h-3 w-3 text-emerald-700" />
              <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav className="container-luxury flex h-16 items-center justify-between gap-3 sm:h-[70px]" aria-label="Main navigation">
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <BrandMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10" />
          <div className="leading-none">
            <span className="block font-serif text-[15px] font-semibold tracking-[0.05em] text-emerald-950 sm:text-[17px]">
              {lang === 'en' ? 'SRI RAJALAKSMI' : 'ஸ்ரீ ராஜலட்சுமி'}
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.26em] text-emerald-700 sm:text-[10px]">
              {lang === 'en' ? 'Hospital · Wellness' : 'மருத்துவமனை'}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-0.5 xl:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                isActive ? 'bg-emerald-50 text-emerald-900' : 'text-ink-soft hover:text-emerald-900'
              }`
            }
          >
            {t.nav.home}
          </NavLink>

          {NAV_GROUPS.map((group) => (
            <div
              key={group.labelKey}
              className="relative"
              onMouseEnter={() => setOpenMenu(group.labelKey)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === group.labelKey ? null : group.labelKey)}
                aria-expanded={openMenu === group.labelKey}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-emerald-900"
              >
                <span>{t.nav[group.labelKey]}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === group.labelKey ? 'rotate-180 text-emerald-700' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === group.labelKey && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: LUXURY_EASE }}
                    className="absolute left-0 top-full pt-1.5"
                  >
                    <div className="min-w-[220px] rounded-2xl border border-emerald-900/12 bg-white p-1.5 shadow-luxury">
                      {group.items.map((item) => (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `block rounded-xl px-4 py-2.5 text-[13px] transition-colors ${
                              isActive
                                ? 'bg-emerald-900 font-medium text-white'
                                : 'text-ink-soft hover:bg-emerald-50 hover:text-emerald-950'
                            }`
                          }
                        >
                          {t.nav[item.labelKey]}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                isActive ? 'bg-emerald-50 text-emerald-900' : 'text-ink-soft hover:text-emerald-900'
              }`
            }
          >
            {t.nav.contact}
          </NavLink>
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/book-appointment" className="btn-primary py-2.5 px-5 text-[13px]">
            {t.nav.bookAppointment}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-emerald-700/25 bg-emerald-50 px-3 text-[11px] font-semibold text-emerald-950"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-700" />
            <span>{lang === 'en' ? 'த' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-900/15 bg-white text-emerald-950"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-emerald-900/10 bg-white xl:hidden"
          >
            <div className="container-luxury space-y-2.5 py-5">
              <Link to="/" className="block rounded-xl px-4 py-2.5 text-sm font-medium text-emerald-950 hover:bg-emerald-50">
                {t.nav.home}
              </Link>

              {NAV_GROUPS.map((group) => {
                const expanded = mobileExpanded === group.labelKey;
                return (
                  <div key={group.labelKey} className="rounded-2xl border border-emerald-900/10 bg-ivory">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : group.labelKey)}
                      className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-emerald-950"
                    >
                      <span>{t.nav[group.labelKey]}</span>
                      <ChevronDown className={`h-4 w-4 text-emerald-700 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                    {expanded && (
                      <div className="space-y-1 px-2 pb-2">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-emerald-900 hover:text-white"
                          >
                            {t.nav[item.labelKey]}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <Link to="/contact" className="block rounded-xl px-4 py-2.5 text-sm font-medium text-emerald-950 hover:bg-emerald-50">
                {t.nav.contact}
              </Link>

              <div className="space-y-2.5 border-t border-emerald-900/10 pt-4">
                <Link to="/book-appointment" className="btn-primary w-full">
                  {t.nav.bookAppointment}
                </Link>
                <a href={SITE_CONFIG.contact.emergencyHref} className="btn-outline-dark w-full text-xs">
                  <Phone className="h-4 w-4 text-emerald-700" />
                  <span>{t.nav.emergency}: {SITE_CONFIG.contact.emergencyDisplay}</span>
                </a>
                <p className="text-center text-[11px] text-ink-muted">{t.nav.sampleNotice}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
