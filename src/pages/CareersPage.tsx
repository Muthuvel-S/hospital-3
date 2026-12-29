import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, CheckCircle2, HeartHandshake, MapPin, Sparkles, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LUXURY_EASE, PageTransition, Reveal } from '../components/MotionPrimitives';
import { CAREER_ROLES, type CareerRole } from '../data/careers';
import { MEDIA } from '../data/media';

export function CareersPage() {
  const [applyingRole, setApplyingRole] = useState<CareerRole | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Careers & Fellowships"
        title="Build a calling rooted in quiet dignity."
        subtitle="We nurture physicians, critical care nurses, pharmacists, and hospitality concierges who carry warmth as naturally as expertise."
        image={MEDIA.doctorTeam}
        breadcrumbs={[{ label: 'About' }, { label: 'Careers' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mb-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: HeartHandshake, title: 'Human-Paced Staffing', text: 'Thoughtful shift rosters and 1:1 to 1:2 critical care nursing ratios protect caregiver wellbeing.' },
              { icon: Sparkles, title: 'Lifelong Learning', text: 'Annual conference sponsorships, clinical fellowships, and simulation workshops in-house.' },
              { icon: Briefcase, title: 'Meaningful Culture', text: 'Collaborative rounds where every nurse, therapist, and doctor voice shapes patient recovery.' },
            ].map((p, i) => (
              <div key={i} className="card-luxury p-7">
                <p.icon className="mb-4 h-6 w-6 text-gold-deep" />
                <h2 className="font-serif text-2xl text-emerald-950">{p.title}</h2>
                <p className="mt-2 text-sm text-ink-soft">{p.text}</p>
              </div>
            ))}
          </div>

          <h2 className="mb-8 font-serif text-4xl text-emerald-950">Current Opportunities (Sample Roles)</h2>
          <div className="space-y-4">
            {CAREER_ROLES.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.04}>
                <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] border border-gold/25 bg-pearl p-6 shadow-soft transition-all hover:border-gold/55 hover:shadow-luxury md:flex-row md:items-center sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-900">{role.department}</span>
                      <span className="text-gold-deep">{role.type}</span>
                      <span className="inline-flex items-center gap-1 text-ink-muted"><MapPin className="h-3 w-3" />{role.location}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-emerald-950">{role.title}</h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-ink-soft">{role.summary}</p>
                    <p className="mt-2 text-xs text-ink-muted">Experience: {role.experience}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setApplyingRole(role);
                      setSubmitted(false);
                    }}
                    className="btn-primary shrink-0"
                  >
                    Apply (Demo)
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {applyingRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setApplyingRole(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-emerald-950/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] border border-gold/30 bg-pearl p-8 shadow-luxury-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Demo Application</p>
                  <h3 className="mt-1 font-serif text-2xl text-emerald-950">{applyingRole.title}</h3>
                </div>
                <button type="button" onClick={() => setApplyingRole(null)} className="rounded-full p-2 hover:bg-ivory-warm">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-800" />
                  <p className="font-serif text-2xl text-emerald-950">Application Logged (Demo)</p>
                  <p className="mt-2 text-sm text-ink-soft">No external data was transmitted. Thank you for exploring careers with us.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <input required placeholder="Full Name" className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                  <input required type="email" placeholder="Email Address" className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                  <input required placeholder="Years of Experience & Current Role" className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                  <textarea rows={3} placeholder="Short note about your clinical passion" className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                  <button type="submit" className="btn-primary w-full">Submit Demo Application</button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
