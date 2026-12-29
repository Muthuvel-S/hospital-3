import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CalendarHeart,
  Clock,
  Compass,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useLanguage } from '../../i18n/LanguageContext';
import { LUXURY_EASE } from '../MotionPrimitives';

const SCENES = [
  {
    image: MEDIA.heroDoctorElderly,
    alt: 'Senior Indian physician with stethoscope in a bright white coat',
    fit: 'object-top',
  },
  {
    image: MEDIA.heroMotherNewborn,
    alt: 'Smiling mother tenderly holding her joyful newborn baby',
    fit: 'object-top',
  },
  {
    image: MEDIA.heroHospitalExterior,
    alt: 'Modern multispeciality hospital exterior framed by greenery',
    fit: 'object-center',
  },
  {
    image: MEDIA.heroNursePatient,
    alt: 'Sunlit modern private patient recovery suite with warm timber accents',
    fit: 'object-center',
  },
];

const SHORT_LABELS_EN = ['Specialist Care', 'Mother & Newborn', 'Green Campus', 'Private Suites'];
const SHORT_LABELS_TA = ['மருத்துவ ஆலோசனை', 'தாய் & சேய்', 'பசுமை வளாகம்', 'தனி அறைகள்'];

export function HeroSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENES.length);
    }, 5800);
    return () => window.clearInterval(id);
  }, []);

  const labels = lang === 'en' ? SHORT_LABELS_EN : SHORT_LABELS_TA;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/75 to-ivory-warm pt-24 pb-10 sm:pt-28 lg:pt-32 lg:pb-16">
      {/* Subtle architectural curved light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full bg-emerald-100/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-gold-pale/65 blur-3xl"
      />

      <div className="container-luxury relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Clean, Authoritative Editorial Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-white px-3.5 py-1.5 shadow-soft"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-900">
                {t.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: LUXURY_EASE }}
              className="text-[clamp(2.35rem,4.9vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-emerald-950"
            >
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block text-emerald-700">{t.hero.headlineLine2}</span>
            </motion.h1>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-soft sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/book-appointment" className="btn-primary px-7 py-3.5">
                <CalendarHeart className="h-4 w-4 text-gold-light" />
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link to="/virtual-tour" className="btn-outline-dark px-6 py-3.5">
                <Compass className="h-4 w-4 text-emerald-700" />
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* Clean Trust Strip */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-emerald-900/12 pt-6">
              <div>
                <div className="flex items-center gap-1.5 text-emerald-800">
                  <Clock className="h-4 w-4 text-gold-deep" />
                  <span className="text-lg font-bold tracking-tight sm:text-xl">24×7</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-ink-muted">Emergency Care</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-emerald-800">
                  <Users className="h-4 w-4 text-gold-deep" />
                  <span className="text-lg font-bold tracking-tight sm:text-xl">95+</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-ink-muted">Senior Doctors</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-emerald-800">
                  <Award className="h-4 w-4 text-gold-deep" />
                  <span className="text-lg font-bold tracking-tight sm:text-xl">28+ yrs</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-ink-muted">Trusted Service</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Framed Photography Showcase */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:ml-auto lg:mr-0">
              <div className="relative overflow-hidden rounded-[2rem] border border-emerald-900/12 bg-white p-2 shadow-luxury-lg">
                <div className="relative h-[300px] overflow-hidden rounded-[1.5rem] bg-emerald-50 sm:h-[380px] lg:h-[420px]">
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={activeIndex}
                      src={SCENES[activeIndex].image}
                      alt={SCENES[activeIndex].alt}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: 'easeOut' }}
                      className={`absolute inset-0 h-full w-full object-cover ${SCENES[activeIndex].fit}`}
                    />
                  </AnimatePresence>

                  {/* Soft subtle bottom gradient only for crisp label legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-emerald-950/65 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-semibold text-emerald-950 shadow-soft">
                      0{activeIndex + 1} · {labels[activeIndex]}
                    </span>
                    <span className="hidden rounded-full bg-emerald-950/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-light sm:inline">
                      {activeIndex + 1} / {SCENES.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Floating Emergency Quick Call Pill (top-left of frame on desktop) */}
              <a
                href={SITE_CONFIG.contact.emergencyHref}
                className="mt-3 flex items-center gap-3 rounded-2xl border border-emerald-900/12 bg-white px-4 py-2.5 shadow-soft transition-colors hover:border-emerald-700/40 sm:absolute sm:-left-6 sm:top-7 sm:mt-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    24×7 Emergency
                  </p>
                  <p className="text-xs font-bold text-emerald-950">{SITE_CONFIG.contact.emergencyDisplay}</p>
                </div>
              </a>

              {/* Clean 4-Tab Scene Switcher BELOW image (never overlaps buttons) */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {labels.map((label, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-xl border px-3 py-2 text-center text-[11px] font-semibold transition-all ${
                        active
                          ? 'border-emerald-900 bg-emerald-900 text-white shadow-soft'
                          : 'border-emerald-900/12 bg-white text-ink-soft hover:border-emerald-700/40 hover:text-emerald-950'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
