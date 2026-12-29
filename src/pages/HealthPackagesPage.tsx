import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Minus, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { HEALTH_PACKAGES, PACKAGE_FEATURE_LABELS } from '../data/packages';
import { MEDIA } from '../data/media';

const TIERS = ['All', 'Essential', 'Executive', 'Women', 'Senior', 'Signature', 'Family'] as const;

export function HealthPackagesPage() {
  const [tier, setTier] = useState<(typeof TIERS)[number]>('All');
  const [compareIds, setCompareIds] = useState<string[]>([
    HEALTH_PACKAGES[0].id,
    HEALTH_PACKAGES[1].id,
    HEALTH_PACKAGES[3].id,
  ]);

  const filtered = useMemo(
    () => (tier === 'All' ? HEALTH_PACKAGES : HEALTH_PACKAGES.filter((p) => p.tier === tier)),
    [tier]
  );

  const compared = useMemo(
    () => HEALTH_PACKAGES.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Preventive Wellness Lounge"
        title="Health checkups paced for peace of mind."
        subtitle="Comprehensive diagnostics with warm South Indian breakfast and same-day specialist reviews. Compare up to three packages side-by-side."
        image={MEDIA.mriDiagnostic}
        breadcrumbs={[{ label: 'Clinical Care' }, { label: 'Health Packages' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          {/* Tier Filter Pills */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
            {TIERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                  tier === t
                    ? 'bg-emerald-900 text-ivory shadow-soft'
                    : 'border border-gold/30 bg-pearl text-ink-soft hover:border-gold'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg, idx) => {
              const inCompare = compareIds.includes(pkg.id);
              return (
                <Reveal key={pkg.id} delay={idx * 0.05}>
                  <div
                    className={`relative flex h-full flex-col rounded-[2rem] border p-7 transition-all duration-500 ${
                      pkg.popular
                        ? 'border-gold bg-emerald-950 text-ivory shadow-luxury-lg'
                        : 'border-gold/25 bg-pearl text-ink shadow-soft hover:shadow-luxury'
                    }`}
                  >
                    {pkg.popular && (
                      <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-950">
                        <Sparkles className="h-3 w-3" /> Signature Choice
                      </span>
                    )}
                    <p className={`text-[10px] uppercase tracking-[0.22em] ${pkg.popular ? 'text-gold-light' : 'text-gold-deep'}`}>
                      {pkg.tier} · {pkg.duration} · {pkg.testsCount} tests
                    </p>
                    <h2 className={`mt-2 font-serif text-2xl ${pkg.popular ? 'text-ivory' : 'text-emerald-950'}`}>
                      {pkg.name}
                    </h2>
                    <p className={`mt-1 text-xs ${pkg.popular ? 'text-ivory/72' : 'text-ink-muted'}`}>{pkg.subtitle}</p>
                    <div className={`my-5 border-y py-4 ${pkg.popular ? 'border-ivory/15' : 'border-gold/20'}`}>
                      <span className={`font-serif text-3xl ${pkg.popular ? 'text-gold-light' : 'text-emerald-900'}`}>
                        {pkg.priceDisplay}
                      </span>
                      <span className={`ml-2 text-xs ${pkg.popular ? 'text-ivory/65' : 'text-ink-muted'}`}>
                        (Sample tariff)
                      </span>
                    </div>
                    <ul className="mb-6 flex-1 space-y-2 text-xs">
                      {pkg.includedTests.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${pkg.popular ? 'text-gold-light' : 'text-gold-deep'}`} />
                          <span className={pkg.popular ? 'text-ivory/85' : 'text-ink-soft'}>{line}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-2.5">
                      <Link to="/book-appointment" className={pkg.popular ? 'btn-gold w-full' : 'btn-primary w-full'}>
                        Book Checkup
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(pkg.id)}
                        className={`w-full rounded-full border py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                          inCompare
                            ? pkg.popular
                              ? 'border-gold-light bg-gold/20 text-gold-light'
                              : 'border-emerald-900 bg-emerald-50 text-emerald-900'
                            : pkg.popular
                            ? 'border-ivory/25 text-ivory/75 hover:border-gold-light'
                            : 'border-gold/30 text-ink-muted hover:border-emerald-900'
                        }`}
                      >
                        {inCompare ? 'Selected for Compare ✓' : 'Add to Comparison'}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="bg-ivory-warm py-20">
        <div className="container-luxury">
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow"><span className="h-px w-8 bg-gold" />Side-by-Side Matrix</span>
            <h2 className="mt-3 font-serif text-4xl text-emerald-950">Compare Selected Packages</h2>
            <p className="mt-2 text-sm text-ink-soft">Toggle up to three packages above to compare clinical coverage at a glance.</p>
          </div>

          <div className="overflow-x-auto rounded-[2rem] border border-gold/25 bg-pearl shadow-luxury">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-gold/25 bg-emerald-950 text-ivory">
                  <th className="p-5 font-serif text-lg font-normal">Included Assessment</th>
                  {compared.map((p) => (
                    <th key={p.id} className="p-5 text-center">
                      <p className="font-serif text-lg font-normal text-ivory">{p.name}</p>
                      <p className="mt-0.5 text-xs font-medium text-gold-light">{p.priceDisplay}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gold/15 bg-ivory/60">
                  <td className="p-4 font-medium text-emerald-950">Diagnostic Parameters</td>
                  {compared.map((p) => (
                    <td key={p.id} className="p-4 text-center font-serif text-lg text-emerald-900">{p.testsCount}</td>
                  ))}
                </tr>
                <tr className="border-b border-gold/15">
                  <td className="p-4 font-medium text-emerald-950">Lounge Duration</td>
                  {compared.map((p) => (
                    <td key={p.id} className="p-4 text-center text-ink-soft">{p.duration}</td>
                  ))}
                </tr>
                {PACKAGE_FEATURE_LABELS.map((feat, idx) => (
                  <tr key={feat.key} className={idx % 2 === 0 ? 'bg-ivory/40' : ''}>
                    <td className="p-4 text-ink-soft">{feat.label}</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-center">
                        {p.features[feat.key] ? (
                          <Check className="mx-auto h-5 w-5 text-emerald-700" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-ink-muted/40" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
