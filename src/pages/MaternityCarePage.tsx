import { Link } from 'react-router-dom';
import { ArrowRight, Baby, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, ImageReveal, PageTransition, Reveal } from '../components/MotionPrimitives';
import { MEDIA } from '../data/media';

const JOURNEY = [
  { stage: '01 · Preconception & First Trimester', title: 'Calm Foundations', text: 'Nutritional mapping, gentle antenatal checkups, early viability scans, and direct access to your obstetrician and midwife.' },
  { stage: '02 · Second Trimester', title: 'Bonding & Readiness', text: 'High-definition 4D anomaly imaging, gestational wellness, prenatal yoga mornings, and calm birth-preference planning.' },
  { stage: '03 · Birth & Lotus LDR Suites', title: 'Gentle Arrival', text: 'Labour, delivery, and skin-to-skin bonding inside one warm private suite — backed discreetly by Level III NICU readiness.' },
  { stage: '04 · Fourth Trimester', title: 'Supported Homecoming', text: 'Dedicated lactation visits, newborn immunisation schedules, postpartum physiotherapy, and evening nurse phone guidance.' },
];

export function MaternityCarePage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Mother & Child Sanctuary"
        title="Welcoming every new life in quiet grace and safety."
        subtitle="Thoughtfully choreographed antenatal wellness, private Lotus LDR birthing suites, Level III NICU readiness, and tender postpartum companionship."
        image={MEDIA.heroMotherNewborn}
        breadcrumbs={[{ label: 'Clinical Care' }, { label: 'Maternity Care' }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow"><span className="h-px w-8 bg-gold" />The Lotus Wing</span>
              <h2 className="mt-4 font-serif text-4xl text-emerald-950 sm:text-5xl">
                Respectful birth is a family memory kept forever.
              </h2>
              <GoldLineDraw className="my-6 max-w-36" />
              <p className="text-base leading-relaxed text-ink-soft">
                Led by Dr. Meenakshi Sundaram and Dr. Ananya Krishnan, our Mother & Child Sanctuary champions unhurried, evidence-based normal deliveries, painless labour choices, and seamless family participation.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: Baby, label: 'Level III NICU', sub: '24×7 neonatology safety' },
                  { icon: Heart, label: 'Private LDR Suites', sub: 'Stay in one calm room' },
                  { icon: Sparkles, label: 'Lactation Guides', sub: 'Gentle newborn feeding' },
                  { icon: ShieldCheck, label: 'High-Risk Expertise', sub: 'Twin & fetal medicine' },
                ].map((x, i) => (
                  <div key={i} className="rounded-2xl border border-gold/20 bg-pearl p-4 shadow-soft">
                    <x.icon className="mb-2 h-5 w-5 text-gold-deep" />
                    <p className="font-serif text-lg text-emerald-950">{x.label}</p>
                    <p className="text-xs text-ink-muted">{x.sub}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/book-appointment?department=maternity" className="btn-primary">
                  Book Maternity Tour <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/rooms" className="btn-outline-dark">Preview Lotus Suites</Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-arch border border-gold/25 bg-pearl p-2.5 shadow-luxury">
                <ImageReveal src={MEDIA.motherBabyCare} alt="Mother holding newborn baby warmly" className="aspect-[4/4.6] rounded-arch" parallax />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-warm py-20 sm:py-24">
        <div className="container-luxury">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="eyebrow justify-center"><span className="h-px w-8 bg-gold" />Step by Step<span className="h-px w-8 bg-gold" /></span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950 sm:text-5xl">Your Maternity Journey</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((j, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="card-luxury h-full p-7">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-deep">{j.stage}</p>
                  <h3 className="mt-3 font-serif text-2xl text-emerald-950">{j.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{j.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
