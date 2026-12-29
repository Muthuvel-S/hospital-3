import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, ImageReveal, PageTransition, Reveal } from '../components/MotionPrimitives';
import { PATIENT_STORIES } from '../data/stories';
import { MEDIA } from '../data/media';

export function PatientStoriesPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Voices of Gratitude"
        title="Stories from the families who trusted us."
        subtitle="Illustrative patient reflections celebrating gentle recoveries, safe new beginnings, and quiet acts of kindness."
        image={MEDIA.familyCare}
        breadcrumbs={[{ label: 'Patient Guide' }, { label: 'Patient Stories' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury space-y-12">
          {PATIENT_STORIES.map((story, idx) => (
            <Reveal key={story.id} delay={0.05}>
              <article className="grid items-center gap-8 rounded-[2.25rem] border border-gold/25 bg-pearl p-6 shadow-luxury sm:p-10 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <ImageReveal
                    src={story.image}
                    alt={story.patientName}
                    className="aspect-[4/3.5] rounded-[1.75rem]"
                  />
                </div>
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                  <div className="mb-4 flex items-center gap-1 text-gold">
                    {Array.from({ length: story.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold" />
                    ))}
                    <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-gold-deep">
                      {story.department} · {story.year}
                    </span>
                  </div>
                  <Quote className="mb-2 h-8 w-8 text-gold/60" />
                  <blockquote className="text-xl font-medium leading-relaxed text-emerald-950">
                    “{story.quote}”
                  </blockquote>
                  <GoldLineDraw className="my-5 max-w-28" />
                  <p className="text-sm leading-relaxed text-ink-soft">{story.fullStory}</p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-4">
                    <div>
                      <p className="font-serif text-lg text-emerald-950">{story.patientName}</p>
                      <p className="text-xs text-ink-muted">{story.ageOrRelation} · {story.city} · Care by {story.doctorName}</p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <div className="rounded-[2rem] bg-emerald-950 p-10 text-center text-ivory sm:p-14">
            <h2 className="font-serif text-3xl sm:text-4xl">We are honoured to care for your family.</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/75">
              Speak with our concierge desk or reserve an appointment with a specialist today.
            </p>
            <Link to="/book-appointment" className="btn-gold mt-7">
              Book Appointment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
