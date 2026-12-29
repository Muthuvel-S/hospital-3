import { useState } from 'react';
import { CheckCircle2, FileText, Search, ShieldCheck, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { INSURANCE_PARTNERS } from '../data/management';
import { MEDIA } from '../data/media';

const STEPS = [
  { n: '01', title: 'Bring Insurance Card & ID', desc: 'Share your active policy e-card, photo ID, and physician admission note at the Insurance Lounge.' },
  { n: '02', title: 'Pre-Authorisation Submission', desc: 'Our financial counsellors prepare and transmit documentation digitally to your insurer or TPA.' },
  { n: '03', title: 'Transparent Estimate Updates', desc: 'We keep your family informed at every milestone with zero surprise line items.' },
  { n: '04', title: 'Graceful Cashless Discharge', desc: 'Final approval coordination completes smoothly while you relax inside your suite.' },
];

export function InsurancePage() {
  const [query, setQuery] = useState('');
  const [sent, setSent] = useState(false);

  const filtered = INSURANCE_PARTNERS.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Cashless Desk & TPAs"
        title="Seamless insurance coordination, quiet peace of mind."
        subtitle="Focus wholeheartedly on healing while our dedicated counsellors guide pre-authorisations, renewals, and cashless discharges."
        image={MEDIA.receptionAtrium}
        breadcrumbs={[{ label: 'Patient Guide' }, { label: 'Insurance' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="card-luxury h-full p-7">
                  <p className="font-serif text-4xl text-gold">{s.n}</p>
                  <h2 className="mt-3 font-serif text-2xl text-emerald-950">{s.title}</h2>
                  <p className="mt-2 text-sm text-ink-soft">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow"><span className="h-px w-8 bg-gold" />Illustrative Network</span>
                <h2 className="mt-2 font-serif text-4xl text-emerald-950">Insurance & TPA Partners</h2>
              </div>
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search insurer or TPA…"
                  className="w-full rounded-full border border-gold/30 bg-pearl py-2.5 pl-10 pr-4 text-sm focus:border-emerald-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((partner, idx) => (
                <div key={idx} className="rounded-2xl border border-gold/25 bg-pearl p-5 shadow-soft">
                  <ShieldCheck className="mb-3 h-5 w-5 text-emerald-800" />
                  <p className="font-serif text-lg text-emerald-950">{partner.name}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold-deep">{partner.type}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-8 rounded-[2.25rem] bg-emerald-950 p-8 text-ivory shadow-luxury-lg lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-5">
              <FileText className="mb-4 h-7 w-7 text-gold-light" />
              <h3 className="font-serif text-3xl">Pre-Authorisation Query</h3>
              <p className="mt-3 text-sm text-ivory/75">
                Unsure whether your policy covers a planned procedure or private suite? Send a quick demo enquiry to our financial desk.
              </p>
            </div>
            <div className="lg:col-span-7">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-gold-light/30 bg-emerald-900/60 p-8 text-center">
                  <CheckCircle2 className="mb-3 h-10 w-10 text-gold-light" />
                  <p className="font-serif text-2xl">Demo Query Received</p>
                  <p className="mt-1 text-xs text-ivory/75">A counsellor would normally follow up within 2 business hours.</p>
                  <button type="button" onClick={() => setSent(false)} className="btn-gold mt-5 text-xs">Send Another</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <input required placeholder="Patient Name" className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-3 text-sm text-ivory placeholder:text-ivory/50 focus:border-gold-light focus:outline-none" />
                  <input required placeholder="Mobile Number" className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-3 text-sm text-ivory placeholder:text-ivory/50 focus:border-gold-light focus:outline-none" />
                  <input required placeholder="Insurer / TPA Name" className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-3 text-sm text-ivory placeholder:text-ivory/50 focus:border-gold-light focus:outline-none sm:col-span-2" />
                  <textarea rows={2} placeholder="Planned treatment or room category (optional)" className="rounded-2xl border border-ivory/20 bg-ivory/5 px-4 py-3 text-sm text-ivory placeholder:text-ivory/50 focus:border-gold-light focus:outline-none sm:col-span-2" />
                  <button type="submit" className="btn-gold sm:col-span-2">
                    <Send className="h-4 w-4" /> Submit Insurance Query (Demo)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
