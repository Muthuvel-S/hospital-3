import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { DOCTORS } from '../data/doctors';
import { DEPARTMENTS } from '../data/departments';
import { MEDIA } from '../data/media';

export function SpecialistsPage() {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((doc) => {
      const matchesDept = deptFilter === 'all' || doc.departmentId === deptFilter;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.departmentName.toLowerCase().includes(q) ||
        doc.role.toLowerCase().includes(q) ||
        doc.languages.some((l) => l.toLowerCase().includes(q)) ||
        doc.expertise.some((e) => e.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [query, deptFilter]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our Physicians"
        title="Distinguished specialists devoted to listening."
        subtitle="Filter by speciality, language, or clinical expertise to find the right consultant for your family."
        image={MEDIA.heroDoctorElderly}
        breadcrumbs={[{ label: 'Clinical Care' }, { label: 'Specialists' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          {/* Search + Filter Bar */}
          <div className="mb-10 flex flex-col gap-4 rounded-[2rem] border border-gold/25 bg-pearl p-5 shadow-soft md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor name, speciality, expertise, or language (e.g. Tamil)…"
                className="w-full rounded-full border border-emerald-900/15 bg-ivory/70 py-3 pl-11 pr-4 text-sm focus:border-gold focus:bg-pearl focus:outline-none"
              />
            </div>

            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              aria-label="Filter by department"
              className="rounded-full border border-emerald-900/15 bg-ivory/70 px-5 py-3 text-sm text-ink focus:border-gold focus:outline-none"
            >
              <option value="all">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>{d.shortTag}</option>
              ))}
            </select>
          </div>

          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-ink-muted">
            Showing {filtered.length} specialist{filtered.length === 1 ? '' : 's'} (Sample Profiles)
          </p>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.04}>
                <Link
                  to={`/specialists/${doc.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-pearl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-luxury"
                >
                  <div className="relative aspect-[4/4.2] overflow-hidden bg-emerald-50">
                    <LuxuryImage
                      src={doc.image}
                      alt={doc.name}
                      className="h-full w-full"
                      imgClassName="object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-emerald-950/85 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      {doc.experienceYears} yrs exp.
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">{doc.departmentName}</p>
                    <h2 className="mt-1.5 font-serif text-2xl text-emerald-950">{doc.name}</h2>
                    <p className="mt-1 text-xs font-medium text-ink-muted">{doc.qualifications}</p>
                    <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-soft">{doc.role}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4 text-xs">
                      <span className="text-ink-muted">{doc.languages.join(' · ')}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-900 group-hover:text-gold-deep">
                        View Profile <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-ink-muted">No doctors match your search. Reset filters to view all.</p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
