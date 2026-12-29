import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Ambulance,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  HeartPulse,
  ScanLine,
  Search,
  Smile,
  Stethoscope,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { DEPARTMENTS } from '../data/departments';
import { MEDIA } from '../data/media';

const ICON_MAP: Record<string, typeof HeartPulse> = {
  HeartPulse, Baby, Brain, Bone, Smile, ScanLine, Stethoscope, Ambulance, Activity,
};

export function DepartmentsPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEPARTMENTS;
    return DEPARTMENTS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortTag.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.procedures.some((p) => p.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Centres of Excellence"
        title="Comprehensive multispeciality care under one serene roof."
        subtitle="Explore our clinical institutes — each guided by senior consultants, modern diagnostics, and gentle nursing teams."
        image={MEDIA.consultationRoom}
        breadcrumbs={[{ label: 'Clinical Care' }, { label: 'Departments' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mx-auto mb-12 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search departments, symptoms, or procedures (e.g. heart, knee, MRI)…"
                className="w-full rounded-full border border-gold/35 bg-pearl py-3.5 pl-12 pr-5 text-sm shadow-soft focus:border-emerald-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dept, idx) => {
              const Icon = ICON_MAP[dept.icon] || HeartPulse;
              return (
                <Reveal key={dept.id} delay={idx * 0.05}>
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-pearl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-luxury"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <LuxuryImage
                        src={dept.image}
                        alt={dept.name}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/65 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-light/50 bg-emerald-950/85 text-gold-light backdrop-blur-md">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-gold-deep">{dept.floor}</p>
                      <h2 className="mt-1.5 font-serif text-2xl text-emerald-950 group-hover:text-emerald-700">
                        {dept.name}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm text-ink-soft">{dept.tagline}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-gold/20 pt-4 text-xs">
                        <span className="text-ink-muted">{dept.phoneExt}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-900">
                          Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-ink-muted">No matching departments found. Try another term.</p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
