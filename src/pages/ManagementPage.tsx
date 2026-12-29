import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Quote } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { LEADERSHIP } from '../data/management';
import { MEDIA } from '../data/media';

export function ManagementPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Stewardship & Governance"
        title="Leadership guided by clinical ethics and warmth."
        subtitle="Meet the physicians, healthcare trustees, and nursing leaders accountable for every safety benchmark and family experience."
        image={MEDIA.doctorTeam}
        breadcrumbs={[{ label: 'About' }, { label: 'Management' }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxury space-y-16">
          {LEADERSHIP.map((leader, idx) => (
            <Reveal key={leader.id} delay={0.05}>
              <article className="grid items-center gap-10 rounded-[2.25rem] border border-gold/25 bg-pearl p-6 shadow-luxury sm:p-10 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-[1.75rem] border border-gold/20 bg-emerald-50">
                    <LuxuryImage
                      src={leader.image}
                      alt={leader.name}
                      className="aspect-[4/4.4] w-full"
                      imgClassName="object-top"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                  <span className="eyebrow">{leader.tenure}</span>
                  <h2 className="mt-3 font-serif text-3xl text-emerald-950 sm:text-4xl">{leader.name}</h2>
                  <p className="mt-1 text-sm font-medium text-gold-deep">{leader.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{leader.credentials}</p>
                  <GoldLineDraw className="my-6 max-w-32" />
                  <Quote className="mb-3 h-7 w-7 text-gold/70" />
                  <blockquote className="text-lg font-normal leading-relaxed text-ink-soft sm:text-xl">
                    “{leader.message}”
                  </blockquote>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ivory-warm py-20">
        <div className="container-luxury grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="eyebrow"><span className="h-px w-8 bg-gold" />Clinical Governance</span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950">Transparent committees, daily accountability.</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Our independent Medical Ethics Board, Infection Control Committee, and Patient Experience Council review quality indicators every week — keeping care rigorous and human.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-ink">
              {[
                'Weekly multidisciplinary morbidity & clinical outcome audits',
                'Anonymous patient comfort feedback delivered to leadership daily',
                'Zero-tolerance medication reconciliation & surgical safety checklists',
                'Dedicated nursing ratios across ICU, NICU, and inpatient suites',
              ].map((item, i) => (
                <p key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] bg-emerald-950 p-10 text-ivory shadow-luxury-lg lg:col-span-6">
            <Award className="mb-4 h-9 w-9 text-gold-light" />
            <h3 className="font-serif text-3xl">Join our healing team</h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory/78">
              We continually welcome compassionate clinicians, critical care nurses, pharmacists, and guest concierges who believe warmth is part of medicine.
            </p>
            <Link to="/careers" className="btn-gold mt-7">Explore Open Roles</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
