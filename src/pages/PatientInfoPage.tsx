import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ClipboardList, Clock, FileCheck, Phone, Search, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LUXURY_EASE, PageTransition } from '../components/MotionPrimitives';
import { FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import { MEDIA } from '../data/media';

export function PatientInfoPage() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? FAQS.filter(
          (f) =>
            f.question.toLowerCase().includes(q) ||
            f.answer.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
        )
      : FAQS;
  }, [query]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Guest Handbook"
        title="Patient & Visitor Information"
        subtitle="Everything you need for a smooth admission, calm stay, and confident recovery home."
        image={MEDIA.heroNursePatient}
        breadcrumbs={[{ label: 'Patient Guide' }, { label: 'Patient Information' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Clock,
                title: 'Visiting Hours',
                items: [
                  'Private Suites: 10:00 AM – 1:00 PM & 4:00 PM – 7:30 PM',
                  'ICU & NICU: Guided short briefing slots with duty team',
                  'Quiet Hours: 9:30 PM – 7:00 AM across all floors',
                ],
              },
              {
                icon: ClipboardList,
                title: 'Admission Checklist',
                items: [
                  'Valid Govt Photo ID (Aadhaar / Passport / PAN)',
                  'Doctor’s admission note & prior scans/medications',
                  'Insurance e-card if opting for cashless processing',
                ],
              },
              {
                icon: FileCheck,
                title: 'Campus Conveniences',
                items: [
                  '24×7 pharmacy & diagnostic imaging pavilion',
                  'Complimentary valet arrival & wheelchair escorts',
                  'Satvik vegetarian cafe & family prayer alcove',
                ],
              },
            ].map((card, i) => (
              <div key={i} className="card-luxury p-7">
                <card.icon className="mb-4 h-6 w-6 text-gold-deep" />
                <h2 className="font-serif text-2xl text-emerald-950">{card.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  {card.items.map((line, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-emerald-950 p-8 text-ivory">
              <ShieldCheck className="mb-3 h-7 w-7 text-gold-light" />
              <h3 className="font-serif text-2xl">Digital Medical Records</h3>
              <p className="mt-2 text-sm text-ivory/78">
                Laboratory reports, radiology imaging links, and discharge summaries are shared securely through our guest relations desk and printed neatly in a linen discharge folder upon request.
              </p>
            </div>
            <div className="rounded-[2rem] border border-gold/25 bg-ivory-warm p-8">
              <Phone className="mb-3 h-7 w-7 text-gold-deep" />
              <h3 className="font-serif text-2xl text-emerald-950">International & Outstation Guests</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Airport pickup guidance, nearby serviced residence suggestions, and bilingual Tamil/English coordinators are available via {SITE_CONFIG.contact.phoneDisplay} (sample).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-warm py-20">
        <div className="container-luxury max-w-4xl">
          <h2 className="text-center font-serif text-4xl text-emerald-950">Search Frequently Asked Questions</h2>
          <div className="relative mt-8">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search appointments, insurance, visiting hours, reports…"
              className="w-full rounded-full border border-gold/30 bg-pearl py-3.5 pl-12 pr-5 text-sm shadow-soft focus:border-emerald-900 focus:outline-none"
            />
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id} className="overflow-hidden rounded-2xl border border-gold/20 bg-pearl shadow-soft">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gold-deep">{item.category}</span>
                      <p className="font-serif text-lg text-emerald-950">{item.question}</p>
                    </div>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-gold-deep transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      >
                        <p className="border-t border-gold/15 px-6 py-4 text-sm text-ink-soft">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
