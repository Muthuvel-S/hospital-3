import { Link } from 'react-router-dom';
import { ArrowRight, Check, UtensilsCrossed, Wifi, Wind } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, ImageReveal, PageTransition, Reveal } from '../components/MotionPrimitives';
import { ROOMS } from '../data/rooms';
import { MEDIA } from '../data/media';

export function RoomsPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Suites & Accommodation"
        title="Residential warmth crafted for restful healing."
        subtitle="Acoustic quietude, warm timber finishes, garden views, and discreet bedside clinical care across five thoughtfully priced suite categories."
        image={MEDIA.royalSuite}
        breadcrumbs={[{ label: 'Campus' }, { label: 'Rooms & Accommodation' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury space-y-14">
          {ROOMS.map((room, idx) => (
            <Reveal key={room.id}>
              <article className="grid items-center gap-8 overflow-hidden rounded-[2.25rem] border border-gold/25 bg-pearl p-6 shadow-luxury sm:p-8 lg:grid-cols-12">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-[1.75rem]">
                    <ImageReveal src={room.image} alt={room.name} className="aspect-[16/10]" />
                    {room.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-gold px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-950">
                        {room.badge}
                      </span>
                    )}
                  </div>
                </div>
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep">
                    {room.areaSqFt} · {room.occupancy}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-emerald-950 sm:text-4xl">{room.name}</h2>
                  <p className="mt-1 text-sm font-medium text-ink-muted">{room.subtitle}</p>
                  <GoldLineDraw className="my-5 max-w-28" />
                  <p className="text-sm leading-relaxed text-ink-soft">{room.description}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {room.amenities.map((a, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-ink">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-5">
                    <div>
                      <p className="font-serif text-3xl text-emerald-900">{room.rate}</p>
                      <p className="text-[11px] text-ink-muted">Indicative sample tariff / night</p>
                    </div>
                    <Link to="/contact" className="btn-primary">
                      Enquire Availability <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-emerald-950 py-16 text-ivory">
        <div className="container-luxury grid gap-8 md:grid-cols-3">
          {[
            { icon: UtensilsCrossed, title: 'Therapeutic Culinary Care', text: 'Dietician-approved warm South Indian & continental healing meals prepared fresh for patients and attendants.' },
            { icon: Wind, title: 'HEPA Quiet Airflow', text: 'Whisper-silent medical air filtration and circadian daylight controls in every suite category.' },
            { icon: Wifi, title: 'Seamless Family Comfort', text: 'High-speed Wi-Fi, bedside tablet requests, and dedicated guest concierge desks on every floor.' },
          ].map((f, i) => (
            <div key={i} className="rounded-3xl border border-gold-light/20 bg-ivory/[0.04] p-7">
              <f.icon className="mb-4 h-6 w-6 text-gold-light" />
              <h3 className="font-serif text-2xl">{f.title}</h3>
              <p className="mt-2 text-sm text-ivory/75">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
