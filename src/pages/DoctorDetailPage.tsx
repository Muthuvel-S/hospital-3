import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Calendar, Clock, Globe, GraduationCap, Quote } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, PageTransition } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { DOCTORS, getDoctorBySlug } from '../data/doctors';

export function DoctorDetailPage() {
  const { slug } = useParams();
  const doc = (slug && getDoctorBySlug(slug)) || DOCTORS[0];

  return (
    <PageTransition>
      <PageHeader
        eyebrow={doc.departmentName}
        title={doc.name}
        subtitle={`${doc.qualifications} · ${doc.role}`}
        breadcrumbs={[
          { label: 'Specialists', to: '/specialists' },
          { label: doc.name },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <Link to="/specialists" className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-900 hover:text-gold-deep">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Specialists
          </Link>

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-[2rem] border border-gold/25 bg-pearl p-2.5 shadow-luxury lg:sticky lg:top-28">
                <LuxuryImage
                  src={doc.image}
                  alt={doc.name}
                  className="aspect-[4/4.6] rounded-[1.5rem]"
                  imgClassName="object-top"
                />
                <div className="p-5 space-y-3 text-sm">
                  <div className="flex items-center gap-2.5 text-ink-soft">
                    <Clock className="h-4 w-4 text-gold-deep shrink-0" />
                    <span>{doc.timings}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-soft">
                    <Calendar className="h-4 w-4 text-gold-deep shrink-0" />
                    <span>{doc.days}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-ink-soft">
                    <Globe className="h-4 w-4 text-gold-deep shrink-0" />
                    <span>{doc.languages.join(', ')}</span>
                  </div>
                  <div className="rounded-xl bg-ivory-warm px-4 py-2.5 text-xs">
                    <span className="text-ink-muted">Consultation Tariff: </span>
                    <strong className="text-emerald-950">{doc.consultationFee}</strong>
                  </div>
                  <Link
                    to={`/book-appointment?doctor=${doc.id}&department=${doc.departmentId}`}
                    className="btn-primary w-full mt-2"
                  >
                    Book with {doc.name.split(' ').slice(0, 2).join(' ')} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bio & Expertise Column */}
            <div className="space-y-10 lg:col-span-8">
              <div className="rounded-[2rem] border border-gold/25 bg-emerald-950 p-8 text-ivory sm:p-10">
                <Quote className="h-8 w-8 text-gold-light/70" />
                <blockquote className="mt-3 text-xl font-medium leading-relaxed text-white sm:text-2xl">
                  “{doc.philosophy}”
                </blockquote>
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-gold-light">Care Philosophy</p>
              </div>

              <div>
                <h2 className="font-serif text-3xl text-emerald-950">Clinical Biography</h2>
                <GoldLineDraw className="my-4 max-w-28" />
                <p className="text-base leading-relaxed text-ink-soft">{doc.bio}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[1.75rem] border border-gold/20 bg-pearl p-7 shadow-soft">
                  <GraduationCap className="mb-4 h-6 w-6 text-gold-deep" />
                  <h3 className="font-serif text-2xl text-emerald-950">Education & Fellowships</h3>
                  <ul className="mt-4 space-y-3 text-sm text-ink-soft">
                    {doc.education.map((ed, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{ed}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.75rem] border border-gold/20 bg-ivory-warm p-7">
                  <Award className="mb-4 h-6 w-6 text-gold-deep" />
                  <h3 className="font-serif text-2xl text-emerald-950">Areas of Expertise</h3>
                  <ul className="mt-4 space-y-3 text-sm text-ink-soft">
                    {doc.expertise.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-800" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
