import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialCounter, GoldLineDraw, ImageReveal, PageTransition, Reveal } from '../components/MotionPrimitives';
import { MEDIA } from '../data/media';
import { SITE_CONFIG } from '../data/siteConfig';

const MILESTONES = [
  { year: '1998', title: 'A 20-Bed Family Sanctuary', text: 'Founded by Dr. S. Rajagopalan with a deeply personal promise: deliver ethical medicine inside the warmth of a family home.' },
  { year: '2005', title: 'Mother & Child Wing Opens', text: 'Expanded to 95 beds with dedicated neonatal care, gentle birthing suites, and round-the-clock paediatric specialists.' },
  { year: '2012', title: 'Heart & Vascular Institute', text: 'Commissioned our first hybrid cardiac catheterisation suite, welcoming interventional cardiologists and rehab therapists.' },
  { year: '2019', title: 'Biophilic Campus Reimagining', text: 'Introduced landscaped courtyard gardens, acoustic healing corridors, and travertine daylight atriums across every floor.' },
  { year: '2026', title: '420-Bed Sanctuary & Sky Suites', text: 'Inaugurated the Sky Garden Wing, 3T ambient MRI suites, and robotic-assisted surgical excellence for future generations.' },
];

export function OurStoryPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our Heritage · Est. 1998"
        title="Twenty-eight years of quiet grace and medical courage."
        subtitle="Born from a vow to never let clinical excellence overshadow human tenderness, Sri Rajalaksmi Hospital has grown alongside three generations of grateful families."
        image={MEDIA.heroHospitalExterior}
        breadcrumbs={[{ label: 'About' }, { label: 'Our Story' }]}
      />

      {/* Editorial Opening */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="eyebrow"><span className="h-px w-8 bg-gold" />The Founding Promise</span>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-emerald-950 sm:text-5xl">
                Healing begins the moment a family exhales in safety.
              </h2>
              <GoldLineDraw className="my-6 max-w-36" />
              <p className="text-base leading-relaxed text-ink-soft">
                Conventional hospitals often overwhelm arriving families with harsh fluorescent glare, hurried voices, and sterile corridors. From day one, we asked a gentler question: what if world-class surgical precision felt as calm and restorative as a sunlit courtyard sanctuary?
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Every material across our campus — warm limestone, fluted walnut, lush native shade trees, and quiet circadian lighting — works silently alongside our clinicians to reduce patient anxiety and nurture recovery.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8">
                  <ImageReveal src={MEDIA.receptionAtrium} alt="Grand atrium" className="aspect-[4/5] rounded-arch shadow-luxury" parallax />
                </div>
                <div className="col-span-4 flex flex-col justify-end gap-4">
                  <ImageReveal src={MEDIA.gardenCourtyard} alt="Courtyard greenery" className="aspect-square rounded-3xl shadow-soft" />
                  <div className="rounded-3xl bg-emerald-950 p-5 text-ivory">
                    <p className="font-serif text-3xl text-gold-light"><EditorialCounter value={28} suffix="+" /></p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ivory/70">Years Serving Families</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ivory-warm py-20 sm:py-28">
        <div className="container-luxury max-w-5xl">
          <div className="text-center">
            <span className="eyebrow justify-center"><span className="h-px w-8 bg-gold" />Chronicles<span className="h-px w-8 bg-gold" /></span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950 sm:text-5xl">Our Journey Through Time</h2>
          </div>

          <div className="relative mt-16 space-y-10 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gold/40 md:before:left-1/2">
            {MILESTONES.map((m, idx) => (
              <Reveal key={m.year} delay={idx * 0.06}>
                <div className={`relative flex flex-col gap-4 pl-14 md:w-1/2 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'}`}>
                  <span
                    className={`absolute left-3 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-ivory md:left-auto ${
                      idx % 2 === 0 ? 'md:-right-2' : 'md:-left-2'
                    }`}
                  />
                  <div className="rounded-3xl border border-gold/25 bg-pearl p-6 shadow-soft">
                    <p className="font-serif text-3xl text-gold-deep">{m.year}</p>
                    <h3 className="mt-1 font-serif text-2xl text-emerald-950">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Leaf, title: 'Biophilic Serenity', text: 'Natural daylight, healing courtyards, and acoustic softness lower stress for patients and caregivers.' },
              { icon: ShieldCheck, title: 'Uncompromising Safety', text: 'ISO Class 5 modular theatres, barcoded medication safety, and multi-specialist clinical audits.' },
              { icon: Sparkles, title: 'Dignity at Every Touch', text: 'Every porter, nurse, receptionist, and senior consultant practises gentle, unhurried hospitality.' },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="card-luxury h-full p-8">
                  <p.icon className="mb-5 h-7 w-7 text-gold-deep" />
                  <h3 className="font-serif text-2xl text-emerald-950">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 rounded-[2rem] bg-emerald-950 p-10 text-center text-ivory sm:p-14">
            <h2 className="font-serif text-3xl sm:text-4xl">Walk the sanctuary yourself.</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/75">
              Experience {SITE_CONFIG.brandName} through our interactive 3D campus tour or meet our leadership stewards.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link to="/virtual-tour" className="btn-gold">Explore 3D Tour <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/management" className="btn-outline-light">Meet Leadership</Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
