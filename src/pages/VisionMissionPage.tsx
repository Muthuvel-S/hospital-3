import { Link } from 'react-router-dom';
import { Compass, Eye, Heart, Shield, Sparkles, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineCenter, PageTransition, Reveal } from '../components/MotionPrimitives';
import { MEDIA } from '../data/media';

const VALUES = [
  { icon: Heart, title: 'Compassion First', text: 'We treat every patient with the tenderness, patience, and candour we would offer our own parents and children.' },
  { icon: Shield, title: 'Clinical Integrity', text: 'Transparent diagnoses, evidence-led recommendations, and honest second opinions — never unnecessary procedures.' },
  { icon: Sparkles, title: 'Quiet Excellence', text: 'Continuous investment in surgical precision, diagnostic speed, nursing ratios, and serene architectural calm.' },
  { icon: Users, title: 'Inclusive Dignity', text: 'Respectful care across every language, age, and background, supported by community outreach programmes.' },
];

export function VisionMissionPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Purpose & Ethos"
        title="Vision, Mission & Our Healing Charter."
        subtitle="Clear guiding principles shaping every architectural detail, bedside conversation, and clinical protocol inside Sri Rajalaksmi Hospital."
        image={MEDIA.gardenCourtyard}
        breadcrumbs={[{ label: 'About' }, { label: 'Vision & Mission' }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[2.5rem] bg-emerald-950 p-10 text-ivory shadow-luxury-lg sm:p-14">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-light/40 bg-ivory/10 text-gold-light">
                    <Eye className="h-6 w-6" />
                  </div>
                  <p className="eyebrow-light">Our Vision</p>
                  <h2 className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">
                    To be South India’s most trusted sanctuary where international medicine and heartfelt human hospitality coexist seamlessly.
                  </h2>
                </div>
                <p className="mt-8 border-t border-ivory/15 pt-5 text-xs uppercase tracking-[0.22em] text-gold-light">
                  Grace · Trust · Generational Care
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-between rounded-[2.5rem] border border-gold/30 bg-ivory-warm p-10 text-emerald-950 shadow-luxury sm:p-14">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-gold-light">
                    <Compass className="h-6 w-6" />
                  </div>
                  <p className="eyebrow">Our Mission</p>
                  <h2 className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">
                    Deliver safe, personalised, transparent healthcare in calm biophilic spaces — while nurturing rural outreach, nursing leadership, and lifelong family wellness.
                  </h2>
                </div>
                <p className="mt-8 border-t border-gold/25 pt-5 text-xs uppercase tracking-[0.22em] text-gold-deep">
                  Compassion · Precision · Stewardship
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-24 text-center">
            <span className="eyebrow justify-center"><span className="h-px w-8 bg-gold" />Core Values<span className="h-px w-8 bg-gold" /></span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950 sm:text-5xl">Four Pillars of Every Encounter</h2>
            <GoldLineCenter className="my-5 max-w-32" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="card-luxury h-full p-7">
                  <v.icon className="mb-5 h-7 w-7 text-gold-deep" />
                  <h3 className="font-serif text-2xl text-emerald-950">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 rounded-[2rem] border border-gold/25 bg-pearl p-8 text-center shadow-soft sm:p-12">
            <h3 className="font-serif text-3xl text-emerald-950">Our Patient Rights Charter</h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              Every guest holds the right to unhurried explanations in English or Tamil, transparent tariff estimates prior to admission, privacy during examination, respectful pain management, and access to medical records without friction.
            </p>
            <Link to="/patient-information" className="btn-primary mt-7">Read Patient Guide</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
