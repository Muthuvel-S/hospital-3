import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { TOUR_HOTSPOTS } from '../data/tourHotspots';
import { MEDIA } from '../data/media';

const HospitalTour3D = lazy(() =>
  import('../components/HospitalTour3D').then((m) => ({ default: m.HospitalTour3D }))
);

export function VirtualTourPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Interactive 3D Experience"
        title="Explore our healing campus in daylight."
        subtitle="Rotate, zoom, and tap architectural pins to preview every sanctuary zone across Sri Rajalaksmi Hospital."
        image={MEDIA.heroHospitalExterior}
        breadcrumbs={[{ label: 'Campus' }, { label: 'Virtual Hospital Tour' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="container-luxury">
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-gold/35 bg-ivory-warm px-5 py-3.5 text-xs text-ink-soft">
            <Info className="h-4 w-4 shrink-0 text-gold-deep" />
            <span>
              <strong>Illustrative Architectural Model:</strong> This interactive 3D campus is a conceptual visualisation created for demonstration and orientation — not a construction blueprint.
            </span>
          </div>

          <Suspense
            fallback={
              <div className="flex h-[560px] items-center justify-center rounded-[1.75rem] border border-emerald-900/15 bg-emerald-50 text-emerald-900 sm:h-[660px]">
                <p className="font-serif text-lg">Loading interactive 3D campus…</p>
              </div>
            }
          >
            <HospitalTour3D />
          </Suspense>
        </div>
      </section>

      <section className="bg-ivory-warm py-20">
        <div className="container-luxury">
          <div className="mb-12 max-w-2xl">
            <span className="eyebrow"><span className="h-px w-8 bg-gold" />Floor-by-Floor Guide</span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950">All Nine Architectural Zones</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOUR_HOTSPOTS.map((spot, idx) => (
              <Reveal key={spot.id} delay={idx * 0.04}>
                <article className="card-luxury flex h-full flex-col overflow-hidden">
                  <div className="relative h-48">
                    <LuxuryImage src={spot.image} alt={spot.label} className="h-full w-full" />
                    <span className="absolute left-4 top-4 rounded-full bg-emerald-950/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      {spot.zone}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="inline-flex items-center gap-1.5 text-xs text-gold-deep">
                      <MapPin className="h-3.5 w-3.5" /> {spot.floor}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl text-emerald-950">{spot.label}</h3>
                    <p className="mt-2 flex-1 text-sm text-ink-soft">{spot.summary}</p>
                    <Link to={spot.routeLink} className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-emerald-900 hover:text-gold-deep">
                      {spot.routeLabel} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
