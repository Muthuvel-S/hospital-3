import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GoldLineDraw, ImageReveal, PageTransition } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { DEPARTMENTS, getDepartmentBySlug } from '../data/departments';
import { DOCTORS, getDoctorById } from '../data/doctors';

export function DepartmentDetailPage() {
  const { slug } = useParams();
  const dept = (slug && getDepartmentBySlug(slug)) || DEPARTMENTS[0];
  const lead = getDoctorById(dept.leadDoctorId) || DOCTORS[0];
  const deptDoctors = DOCTORS.filter((d) => d.departmentId === dept.id);

  return (
    <PageTransition>
      <PageHeader
        eyebrow={dept.shortTag}
        title={dept.name}
        subtitle={dept.tagline}
        image={dept.image}
        breadcrumbs={[{ label: 'Departments', to: '/departments' }, { label: dept.shortTag }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <Link to="/departments" className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-900 hover:text-gold-deep">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Departments
          </Link>

          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main content */}
            <div className="space-y-12 lg:col-span-8">
              <div>
                <ImageReveal src={dept.image} alt={dept.name} className="aspect-[16/9] rounded-[2rem] shadow-luxury" />
                <p className="mt-8 text-base leading-relaxed text-ink-soft sm:text-lg">{dept.description}</p>
              </div>

              <div className="rounded-[2rem] border border-gold/25 bg-pearl p-8 shadow-soft">
                <h2 className="font-serif text-3xl text-emerald-950">Clinical Highlights</h2>
                <GoldLineDraw className="my-5 max-w-28" />
                <ul className="grid gap-3.5 sm:grid-cols-2">
                  {dept.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[1.75rem] border border-gold/20 bg-ivory-warm p-7">
                  <h3 className="font-serif text-2xl text-emerald-950">Key Procedures</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                    {dept.procedures.map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.75rem] border border-gold/20 bg-emerald-950 p-7 text-ivory">
                  <h3 className="font-serif text-2xl text-gold-light">Facilities & Technology</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ivory/82">
                    {dept.facilities.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-light" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {deptDoctors.length > 0 && (
                <div>
                  <h2 className="mb-6 font-serif text-3xl text-emerald-950">Specialists in this Wing</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {deptDoctors.map((doc) => (
                      <Link
                        key={doc.id}
                        to={`/specialists/${doc.slug}`}
                        className="flex items-center gap-4 rounded-2xl border border-gold/25 bg-pearl p-4 shadow-soft transition-all hover:border-gold/60 hover:shadow-luxury"
                      >
                        <LuxuryImage src={doc.image} alt={doc.name} className="h-20 w-20 shrink-0 rounded-2xl" imgClassName="object-top" />
                        <div>
                          <p className="font-serif text-lg text-emerald-950">{doc.name}</p>
                          <p className="text-xs text-gold-deep">{doc.qualifications}</p>
                          <p className="mt-1 text-[11px] text-ink-muted">{doc.days}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-[2rem] border border-gold/30 bg-pearl p-7 shadow-luxury lg:sticky lg:top-28">
                <p className="eyebrow">Wing Overview</p>
                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    <span>{dept.floor}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    <span>{dept.timings}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    <span>Direct Wing Desk: {dept.phoneExt}</span>
                  </div>
                  {dept.beds && (
                    <p className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900">
                      {dept.beds}
                    </p>
                  )}
                </div>

                <div className="my-6 border-t border-gold/20 pt-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">Department Lead</p>
                  <Link to={`/specialists/${lead.slug}`} className="mt-3 flex items-center gap-3 group">
                    <LuxuryImage src={lead.image} alt={lead.name} className="h-14 w-14 rounded-full" imgClassName="object-top" />
                    <div>
                      <p className="font-serif text-lg text-emerald-950 group-hover:text-gold-deep">{lead.name}</p>
                      <p className="text-xs text-ink-muted">{lead.experienceYears} yrs experience</p>
                    </div>
                  </Link>
                </div>

                <Link to="/book-appointment" className="btn-primary w-full">
                  Book Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/virtual-tour" className="btn-outline-dark mt-3 w-full text-xs">
                  Locate on 3D Campus Tour
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
