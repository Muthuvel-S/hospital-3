import { lazy, Suspense, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {
  Activity,
  Ambulance,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Check,
  ChevronDown,
  Clock,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Phone,
  Quote,
  ScanLine,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Users,
} from 'lucide-react';
import { HeroSection } from '../components/home/HeroSection';
import { QuickBookingPanel } from '../components/QuickBookingPanel';
const HospitalTour3D = lazy(() =>
  import('../components/HospitalTour3D').then((m) => ({ default: m.HospitalTour3D }))
);
import { GalleryLightboxModal } from '../components/home/GalleryLightboxModal';
import {
  BotanicalSprig,
  EditorialCounter,
  GoldLineCenter,
  GoldLineDraw,
  ImageReveal,
  LUXURY_EASE,
  OrganicWaveDivider,
  PageTransition,
  Reveal,
} from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { MEDIA } from '../data/media';
import { DEPARTMENTS } from '../data/departments';
import { DOCTORS } from '../data/doctors';
import { ROOMS } from '../data/rooms';
import { HEALTH_PACKAGES } from '../data/packages';
import { PATIENT_STORIES } from '../data/stories';
import { GALLERY_ITEMS } from '../data/gallery';
import { FAQS } from '../data/faqs';
import { INSURANCE_PARTNERS, LEADERSHIP } from '../data/management';

const ICON_MAP: Record<string, typeof HeartPulse> = {
  HeartPulse,
  Baby,
  Brain,
  Bone,
  Smile,
  ScanLine,
  Stethoscope,
  Ambulance,
  Activity,
};

export function HomePage() {
  const { lang, t } = useLanguage();
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS[0].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const selectedRoom = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];
  const featuredDepts = DEPARTMENTS.filter((d) => d.featured);
  const leadMessage = LEADERSHIP[1];

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    const list = q
      ? FAQS.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q) || f.category.toLowerCase().includes(q))
      : FAQS.slice(0, 6);
    return list;
  }, [faqQuery]);

  return (
    <PageTransition>
      {/* 1. CINEMATIC HERO */}
      <HeroSection />

      {/* 2. FLOATING QUICK APPOINTMENT BOOKING */}
      <QuickBookingPanel />

      {/* 3. OUR STORY & PHILOSOPHY */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <BotanicalSprig className="absolute -left-10 top-12 h-64 w-64 text-gold/25" />
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Asymmetrical Image Composition */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[520px] lg:mx-0">
                <div className="overflow-hidden rounded-arch border border-gold/25 bg-pearl p-2.5 shadow-luxury">
                  <ImageReveal
                    src={MEDIA.receptionAtrium}
                    alt="Sunlit grand reception atrium at Sri Rajalaksmi Hospital"
                    className="aspect-[4/5] rounded-arch"
                    parallax
                  />
                </div>
                {/* Inset floating frame */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
                  className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-3xl border-4 border-ivory bg-pearl shadow-luxury-lg sm:block lg:-right-10"
                >
                  <ImageReveal
                    src={MEDIA.gardenCourtyard}
                    alt="Tranquil landscaped healing gardens"
                    className="aspect-[4/3]"
                  />
                </motion.div>
                {/* Floating est. medallion */}
                <div className="absolute left-0 top-10 -translate-x-4 rounded-2xl border border-gold/40 bg-emerald-950 px-5 py-4 text-ivory shadow-luxury sm:-translate-x-8">
                  <p className="font-serif text-3xl text-gold-light">{SITE_CONFIG.foundedYear}</p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ivory/75">Year Founded</p>
                </div>
              </div>
            </div>

            {/* Narrative */}
            <div className="lg:col-span-6">
              <Reveal>
                <span className="eyebrow">
                  <span className="h-px w-8 bg-gold" />
                  {t.sections.storyEyebrow}
                </span>
                <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-emerald-950 sm:text-5xl">
                  {t.sections.storyTitle}
                </h2>
              </Reveal>
              <GoldLineDraw className="my-7 max-w-36" />
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
                  Founded as a 20-bed family nursing sanctuary in 1998, Sri Rajalaksmi Hospital has blossomed
                  into a 420-bed multispeciality destination without ever losing its founding warmth. Every
                  courtyard, corridor, and consultation suite is shaped around natural daylight, hushed acoustics,
                  and deeply unhurried clinical listening.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  From welcoming a family’s first newborn to guiding a grandparent safely through cardiac renewal,
                  we unite evidence-based international protocols with genuine South Indian hospitality.
                </p>
              </Reveal>

              {/* Editorial Stats */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gold/25 pt-8 sm:grid-cols-4">
                {SITE_CONFIG.stats.map((st, idx) => (
                  <Reveal key={idx} delay={idx * 0.08}>
                    <p className="font-serif text-3xl text-emerald-900 sm:text-4xl">
                      <EditorialCounter value={st.value} suffix={st.suffix} />
                    </p>
                    <p className="mt-1 text-xs leading-snug text-ink-muted">
                      {lang === 'en' ? st.labelEn : st.labelTa}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/our-story" className="btn-primary">
                  <span>{t.sections.storyCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/vision-mission" className="btn-outline-dark">
                  Vision & Mission
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MESSAGE FROM MANAGEMENT */}
      <OrganicWaveDivider topColor="#FAFCFF" bottomColor="#103468" />
      <section className="relative overflow-hidden bg-emerald-900 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-emerald-glow opacity-75" />
        <BotanicalSprig className="absolute right-0 top-10 h-72 w-72 text-gold-light/12" reverse />

        <div className="container-luxury relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2.5 shadow-luxury-lg lg:mx-0">
                <ImageReveal
                  src={leadMessage.image}
                  alt={leadMessage.name}
                  className="aspect-[4/4.6] rounded-[1.5rem]"
                  imgClassName="object-top"
                />
                <div className="px-4 pt-4 pb-2 text-left">
                  <p className="font-serif text-lg font-semibold text-white">{leadMessage.name}</p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
                    {leadMessage.title}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <span className="eyebrow-light">
                <span className="h-px w-8 bg-gold-light" />
                {t.sections.managementEyebrow}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl">
                {t.sections.managementTitle}
              </h2>
              <Quote className="mt-7 h-9 w-9 text-gold-light/70" />
              <blockquote className="mt-3 text-lg font-normal leading-relaxed text-white/90 sm:text-xl">
                “{leadMessage.message}”
              </blockquote>
              <GoldLineDraw className="my-8 max-w-48" />
              <div className="flex flex-wrap items-center gap-6">
                <Link to="/management" className="btn-gold">
                  <span>{t.sections.managementCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.accreditations.map((acc) => (
                    <span
                      key={acc.code}
                      className="rounded-full border border-gold-light/30 bg-ivory/5 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light"
                    >
                      {acc.code}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OrganicWaveDivider topColor="#103468" bottomColor="#FAFCFF" flip />

      {/* 5. SIGNATURE SPECIALITIES */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.specialitiesEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.specialitiesTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.specialitiesSubtitle}
              </p>
            </div>
            <Link to="/departments" className="btn-outline-dark shrink-0">
              <span>{t.sections.viewAllDepts}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredDepts.map((dept, idx) => {
              const Icon = ICON_MAP[dept.icon] || HeartPulse;
              return (
                <Reveal key={dept.id} delay={idx * 0.06}>
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-pearl shadow-soft transition-all duration-500 ease-luxury hover:-translate-y-1 hover:border-gold/50 hover:shadow-luxury"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <LuxuryImage
                        src={dept.image}
                        alt={dept.name}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-luxury group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-light/50 bg-emerald-950/80 text-gold-light backdrop-blur-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="absolute right-4 top-4 rounded-full bg-pearl/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-950 backdrop-blur-sm">
                        {dept.shortTag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-serif text-2xl text-emerald-950 transition-colors group-hover:text-emerald-700">
                        {lang === 'en' ? dept.name : dept.nameTa}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">{dept.tagline}</p>
                      <div className="mt-6 flex items-center justify-between border-t border-gold/20 pt-4 text-xs">
                        <span className="text-ink-muted">{dept.floor}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-900 group-hover:text-gold-deep">
                          {t.common.viewDetails}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MEET OUR SPECIALISTS */}
      <section className="relative overflow-hidden bg-ivory-warm py-20 sm:py-28">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.doctorsEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.doctorsTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.doctorsSubtitle}
              </p>
            </div>
            <Link to="/specialists" className="btn-primary shrink-0">
              <span>{t.sections.viewAllDoctors}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 luxury-swiper">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1.1}
              breakpoints={{
                640: { slidesPerView: 2.1 },
                1024: { slidesPerView: 3.1 },
                1280: { slidesPerView: 3.5 },
              }}
              autoplay={{ delay: 5200, disableOnInteraction: true }}
              pagination={{ clickable: true }}
              className="!pb-14"
            >
              {DOCTORS.slice(0, 6).map((doc) => (
                <SwiperSlide key={doc.id} className="!h-auto">
                  <Link
                    to={`/specialists/${doc.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-pearl shadow-soft transition-all duration-500 hover:border-gold/50 hover:shadow-luxury"
                  >
                    <div className="relative aspect-[4/4.3] overflow-hidden bg-emerald-50">
                      <LuxuryImage
                        src={doc.image}
                        alt={doc.name}
                        className="h-full w-full"
                        imgClassName="object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute bottom-3 left-3 rounded-full bg-emerald-950/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-light backdrop-blur-md">
                        {doc.experienceYears} {t.common.yearsExp}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">
                        {doc.departmentName}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-emerald-950">{doc.name}</h3>
                      <p className="mt-1 text-xs font-medium text-ink-muted">{doc.qualifications}</p>
                      <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-soft">{doc.role}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4 text-xs text-emerald-900">
                        <span>{doc.languages.join(' · ')}</span>
                        <span className="inline-flex items-center gap-1 font-medium group-hover:text-gold-deep">
                          Profile <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* 7. SIGNATURE 3D HOSPITAL TOUR */}
      <section className="relative py-20 sm:py-28">
        <div className="container-luxury">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-gold" />
              {t.sections.tourEyebrow}
              <span className="h-px w-8 bg-gold" />
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
              {t.sections.tourTitle}
            </h2>
            <GoldLineCenter className="my-5 max-w-32" />
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              {t.sections.tourSubtitle}
            </p>
          </div>

          <Suspense
            fallback={
              <div className="flex h-[480px] items-center justify-center rounded-[1.75rem] border border-emerald-900/15 bg-emerald-50 text-emerald-900 sm:h-[540px]">
                <p className="font-serif text-lg">Preparing interactive 3D campus…</p>
              </div>
            }
          >
            <HospitalTour3D compact />
          </Suspense>

          <div className="mt-8 flex justify-center">
            <Link to="/virtual-tour" className="btn-primary">
              <span>{t.sections.tourFullCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PREMIUM PATIENT ROOMS */}
      <section className="relative overflow-hidden bg-emerald-50 py-16 text-emerald-950 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-emerald-glow opacity-55" />
        <div className="container-luxury relative z-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.roomsEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.roomsTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.roomsSubtitle}
              </p>
            </div>
            <Link to="/rooms" className="btn-primary shrink-0">
              <span>{t.sections.exploreRooms}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Selector tabs */}
            <div className="space-y-2.5 lg:col-span-4">
              {ROOMS.map((room) => {
                const active = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
                      active
                        ? 'border-emerald-900 bg-emerald-900 text-white shadow-luxury'
                        : 'border-emerald-900/12 bg-white text-emerald-950 hover:border-emerald-700/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className={`font-serif text-lg ${active ? 'text-white' : 'text-emerald-950'}`}>{room.name}</p>
                        <p className={`mt-0.5 text-xs ${active ? 'text-white/75' : 'text-ink-muted'}`}>{room.areaSqFt} · {room.occupancy}</p>
                      </div>
                      <span className={`shrink-0 text-sm font-semibold ${active ? 'text-gold-light' : 'text-emerald-800'}`}>{room.rate}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Room Preview */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRoom.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="overflow-hidden rounded-[1.75rem] border border-emerald-900/12 bg-white shadow-luxury-lg"
                >
                  <div className="relative h-64 sm:h-80 lg:h-96">
                    <LuxuryImage src={selectedRoom.image} alt={selectedRoom.name} className="h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent" />
                    {selectedRoom.badge && (
                      <span className="absolute left-5 top-5 rounded-full bg-gold px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-950">
                        {selectedRoom.badge}
                      </span>
                    )}
                    <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl text-white sm:text-3xl">{selectedRoom.name}</h3>
                        <p className="text-sm text-gold-light">{selectedRoom.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-serif text-2xl text-gold-light sm:text-3xl">{selectedRoom.rate}</p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-white/75">{t.common.perNight}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-sm leading-relaxed text-ink-soft">{selectedRoom.description}</p>
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {selectedRoom.amenities.slice(0, 4).map((am, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                          <span>{am}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 9. MOTHER & CHILD CARE */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ivory-warm via-pearl to-emerald-50/70 py-20 sm:py-28">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.maternityEyebrow}
              </span>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-emerald-950 sm:text-5xl">
                {t.sections.maternityTitle}
              </h2>
              <GoldLineDraw className="my-6 max-w-36" />
              <p className="text-base leading-relaxed text-ink-soft">{t.sections.maternitySubtitle}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { title: 'Private LDR Suites', desc: 'Birth & bond peacefully in one serene room.' },
                  { title: 'Level III NICU', desc: '24×7 neonatology safety steps away.' },
                  { title: 'Midwifery & Yoga', desc: 'Gentle antenatal confidence sessions.' },
                  { title: 'Lactation Support', desc: 'Unhurried guidance even after discharge.' },
                ].map((item, i) => (
                  <div key={i} className="rounded-2xl border border-gold/20 bg-pearl/90 p-5 shadow-soft">
                    <Sparkles className="mb-2 h-4 w-4 text-gold-deep" />
                    <h3 className="font-serif text-lg text-emerald-950">{item.title}</h3>
                    <p className="mt-1 text-xs text-ink-muted">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Link to="/maternity-care" className="btn-primary">
                  <span>{t.sections.exploreMaternity}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden rounded-arch border border-gold/25 bg-pearl p-2 shadow-luxury">
                  <ImageReveal
                    src={MEDIA.heroMotherNewborn}
                    alt="Mother welcoming her newborn in a calm maternity sanctuary"
                    className="aspect-[3/4] rounded-arch"
                    parallax
                  />
                </div>
                <div className="col-span-5 flex flex-col justify-end gap-4">
                  <div className="overflow-hidden rounded-3xl border border-gold/20 bg-pearl p-1.5 shadow-soft">
                    <ImageReveal
                      src={MEDIA.motherBabyCare}
                      alt="Gentle newborn care"
                      className="aspect-square rounded-[1.2rem]"
                    />
                  </div>
                  <div className="rounded-3xl bg-emerald-900 p-5 text-ivory shadow-luxury">
                    <p className="font-serif text-3xl text-gold-light">6,000+</p>
                    <p className="mt-1 text-xs text-ivory/80">Joyful births guided gently by our maternity team</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAMILY HEALTH PROGRAMMES */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-gold" />
              {t.sections.familyEyebrow}
              <span className="h-px w-8 bg-gold" />
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
              {t.sections.familyTitle}
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Baby, title: 'Little Steps Paediatric Club', desc: 'Growth charts, immunisation reminders, nutrition & gentle annual wellness visits.' },
              { icon: HeartPulse, title: 'Active Midlife Heart Watch', desc: 'Proactive lipid, stress & metabolic guidance tailored for busy South Asian families.' },
              { icon: Users, title: 'Women Across Generations', desc: 'Hormonal balance, fertility, prenatal, bone density & serene menopause care.' },
              { icon: HeartHandshake, title: 'Silver Grace Senior Circle', desc: 'Priority OPD escorts, medication reviews, fall-risk coaching & home nursing checks.' },
            ].map((prog, idx) => (
              <Reveal key={idx} delay={idx * 0.07}>
                <div className="card-luxury flex h-full flex-col p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-gold-light">
                    <prog.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-emerald-950">{prog.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{prog.desc}</p>
                  <Link
                    to="/health-packages"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep hover:text-emerald-900"
                  >
                    Explore Programme <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HEALTH CHECKUP PACKAGES */}
      <section className="bg-ivory-warm py-20 sm:py-28">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.packagesEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.packagesTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.packagesSubtitle}
              </p>
            </div>
            <Link to="/health-packages" className="btn-primary shrink-0">
              <span>{t.sections.comparePackages}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {HEALTH_PACKAGES.slice(0, 3).map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-[2rem] border p-8 transition-all duration-500 ${
                    pkg.popular
                      ? 'border-gold bg-emerald-950 text-ivory shadow-luxury-lg'
                      : 'border-gold/25 bg-pearl text-ink shadow-soft hover:shadow-luxury'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3.5 left-8 rounded-full bg-gold px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-950">
                      Signature Choice
                    </span>
                  )}
                  <p className={`text-[11px] uppercase tracking-[0.22em] ${pkg.popular ? 'text-gold-light' : 'text-gold-deep'}`}>
                    {pkg.tier} · {pkg.duration}
                  </p>
                  <h3 className={`mt-2 font-serif text-3xl ${pkg.popular ? 'text-ivory' : 'text-emerald-950'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`mt-2 text-xs leading-relaxed ${pkg.popular ? 'text-ivory/72' : 'text-ink-muted'}`}>
                    {pkg.recommendedFor}
                  </p>
                  <div className={`my-6 border-y py-5 ${pkg.popular ? 'border-ivory/15' : 'border-gold/20'}`}>
                    <span className={`font-serif text-4xl ${pkg.popular ? 'text-gold-light' : 'text-emerald-900'}`}>
                      {pkg.priceDisplay}
                    </span>
                    <span className={`ml-2 text-xs ${pkg.popular ? 'text-ivory/65' : 'text-ink-muted'}`}>
                      {t.common.perPackage} · {pkg.testsCount} parameters
                    </span>
                  </div>
                  <ul className="mb-8 flex-1 space-y-2.5 text-sm">
                    {pkg.includedTests.slice(0, 5).map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${pkg.popular ? 'text-gold-light' : 'text-gold-deep'}`} />
                        <span className={pkg.popular ? 'text-ivory/85' : 'text-ink-soft'}>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/book-appointment"
                    className={pkg.popular ? 'btn-gold w-full' : 'btn-outline-dark w-full'}
                  >
                    Reserve Checkup (Demo)
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. PATIENT STORIES */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-gold" />
              {t.sections.storiesEyebrow}
              <span className="h-px w-8 bg-gold" />
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
              {t.sections.storiesTitle}
            </h2>
          </div>

          <div className="luxury-swiper">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={28}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 2.2 },
              }}
              autoplay={{ delay: 6200, disableOnInteraction: true }}
              pagination={{ clickable: true }}
              className="!pb-14"
            >
              {PATIENT_STORIES.map((story) => (
                <SwiperSlide key={story.id} className="!h-auto">
                  <article className="flex h-full flex-col rounded-[2rem] border border-gold/20 bg-pearl p-7 shadow-soft sm:p-9">
                    <div className="mb-5 flex items-center gap-1 text-gold">
                      {Array.from({ length: story.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold" />
                      ))}
                    </div>
                    <blockquote className="flex-1 text-base leading-relaxed text-ink-soft sm:text-lg">
                      “{story.quote}”
                    </blockquote>
                    <div className="mt-7 flex items-center gap-4 border-t border-gold/20 pt-5">
                      <LuxuryImage
                        src={story.image}
                        alt={story.patientName}
                        className="h-14 w-14 shrink-0 rounded-full border border-gold/35"
                      />
                      <div>
                        <p className="font-serif text-lg text-emerald-950">{story.patientName}</p>
                        <p className="text-xs text-ink-muted">
                          {story.ageOrRelation} · {story.city}
                        </p>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="mt-2 text-center">
            <Link to="/patient-stories" className="btn-outline-dark">
              Read All Patient Stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. INSURANCE SERVICES */}
      <section className="relative overflow-hidden bg-emerald-50/70 py-20 sm:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.insuranceEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.insuranceTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.insuranceSubtitle}
              </p>
              <div className="mt-7 flex items-center gap-3 text-sm text-emerald-900">
                <ShieldCheck className="h-5 w-5 text-gold-deep" />
                <span>Dedicated pre-authorisation lounge open Mon–Sat, 8 AM – 7 PM</span>
              </div>
              <Link to="/insurance" className="btn-primary mt-8">
                <span>{t.sections.exploreInsurance}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
              {INSURANCE_PARTNERS.slice(0, 9).map((partner, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-gold/20 bg-pearl p-4 shadow-soft transition-colors hover:border-gold/55"
                >
                  <p className="font-serif text-sm font-medium text-emerald-950">{partner.name}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-gold-deep">
                    {partner.type} · Cashless
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 14. INFRASTRUCTURE GALLERY */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.galleryEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.galleryTitle}
              </h2>
            </div>
            <Link to="/gallery" className="btn-outline-dark">
              <span>{t.sections.viewGallery}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-12">
            {GALLERY_ITEMS.slice(0, 6).map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 h-72 sm:h-96'
                  : idx === 1
                  ? 'md:col-span-5 h-72 sm:h-96'
                  : 'md:col-span-3 h-64';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-3xl border border-gold/20 text-left shadow-soft ${spanClass}`}
                >
                  <LuxuryImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-5 right-5 text-ivory">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">{item.category}</p>
                    <p className="font-serif text-lg">{item.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. COMMUNITY HEALTHCARE INITIATIVES */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-ivory-warm py-16 text-emerald-950 sm:py-24">
        <div className="container-luxury relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageReveal
                src={MEDIA.communityCamp}
                alt="Community healthcare outreach camp"
                className="aspect-[16/11] rounded-[2rem] border border-emerald-900/10 shadow-luxury"
              />
            </div>
            <div className="lg:col-span-6">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.communityEyebrow}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.communityTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.sections.communitySubtitle}
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-emerald-900/12 pt-7">
                {[
                  { n: '140+', l: 'Free camps hosted' },
                  { n: '32,000', l: 'Lives screened' },
                  { n: '18', l: 'Adopted villages' },
                ].map((c, i) => (
                  <div key={i}>
                    <p className="font-serif text-2xl text-emerald-800 sm:text-3xl">{c.n}</p>
                    <p className="mt-1 text-xs text-ink-muted">{c.l}</p>
                  </div>
                ))}
              </div>
              <Link to="/news-events" className="btn-primary mt-8">
                View Outreach Stories <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 16. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury max-w-4xl">
          <div className="text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-gold" />
              {t.sections.faqEyebrow}
              <span className="h-px w-8 bg-gold" />
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
              {t.sections.faqTitle}
            </h2>
          </div>

          <div className="relative mt-8">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" />
            <input
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder={t.sections.faqSearchPlaceholder}
              className="w-full rounded-full border border-gold/30 bg-pearl py-3.5 pl-12 pr-5 text-sm text-ink shadow-soft placeholder:text-ink-muted/70 focus:border-emerald-900 focus:outline-none"
            />
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-muted">No matching answers found — please contact our concierge desk.</p>
            ) : (
              filteredFaqs.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div key={item.id} className="overflow-hidden rounded-2xl border border-gold/20 bg-pearl shadow-soft">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(open ? null : item.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-serif text-lg text-emerald-950">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-gold-deep transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-gold/15 px-6 py-4 text-sm leading-relaxed text-ink-soft">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 17. LOCATION & CONTACT */}
      <section className="bg-ivory-warm py-20 sm:py-24">
        <div className="container-luxury">
          <div className="grid gap-10 rounded-[2.5rem] border border-gold/25 bg-pearl p-8 shadow-luxury lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">
                <span className="h-px w-8 bg-gold" />
                {t.sections.contactEyebrow}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal text-emerald-950 sm:text-5xl">
                {t.sections.contactTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t.sections.contactSubtitle}</p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="font-medium text-emerald-950">{SITE_CONFIG.contact.addressLine1}</p>
                    <p className="text-ink-muted">{SITE_CONFIG.contact.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <p className="text-ink-soft">{lang === 'en' ? SITE_CONFIG.contact.hours : SITE_CONFIG.contact.hoursTa}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <p className="text-ink-soft">
                    Desk: <strong className="text-emerald-950">{SITE_CONFIG.contact.phoneDisplay}</strong> · 24×7 Emergency:{' '}
                    <strong className="text-emerald-900">{SITE_CONFIG.contact.emergencyDisplay}</strong>
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/book-appointment" className="btn-primary">
                  Book Appointment
                </Link>
                <Link to="/contact" className="btn-outline-dark">
                  Send Enquiry
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 lg:col-span-6">
              <LuxuryImage
                src={MEDIA.heroHospitalExterior}
                alt="Sri Rajalaksmi Hospital verdant campus arrival"
                className="h-full min-h-[300px] w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-gold-light/30 bg-emerald-950/80 p-5 text-ivory backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">Campus Location (Sample)</p>
                <p className="mt-1 font-serif text-xl">Emerald Courtyard Campus · Anna Nagar West</p>
                <p className="mt-1 text-xs text-ivory/72">{SITE_CONFIG.contact.mapEmbedNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightboxModal
        items={GALLERY_ITEMS}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </PageTransition>
  );
}
