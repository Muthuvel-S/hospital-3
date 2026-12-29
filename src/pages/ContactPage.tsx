import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageTransition } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { SITE_CONFIG } from '../data/siteConfig';
import { MEDIA } from '../data/media';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const prev = JSON.parse(localStorage.getItem('srh-demo-enquiries') || '[]');
      localStorage.setItem('srh-demo-enquiries', JSON.stringify([{ name, phone, email, topic, message, at: new Date().toISOString() }, ...prev].slice(0, 20)));
    } catch {
      // ignore storage errors
    }
    setSent(true);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Visit & Connect"
        title="Always here to listen and guide your family."
        subtitle="Reach our concierge desk, emergency wing, or patient relations office — all contact details below are illustrative sample data."
        image={MEDIA.heroHospitalExterior}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[2rem] bg-emerald-950 p-8 text-ivory shadow-luxury-lg">
                <p className="eyebrow-light">24×7 Emergency & Ambulance</p>
                <p className="mt-2 font-serif text-3xl text-gold-light">{SITE_CONFIG.contact.emergencyDisplay}</p>
                <p className="mt-1 text-xs text-ivory/72">Dedicated West Wing ambulance court · Direct triage physicians</p>
              </div>

              <div className="card-luxury space-y-5 p-8">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Campus Address (Sample)</p>
                    <p className="mt-1 font-medium text-emerald-950">{SITE_CONFIG.contact.addressLine1}</p>
                    <p className="text-sm text-ink-soft">{SITE_CONFIG.contact.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Concierge & Reception</p>
                    <p className="mt-1 text-sm text-ink-soft">{SITE_CONFIG.contact.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Email Desks</p>
                    <p className="mt-1 text-sm text-ink-soft break-all">{SITE_CONFIG.contact.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Hours</p>
                    <p className="mt-1 text-sm text-ink-soft">{SITE_CONFIG.contact.hours}</p>
                  </div>
                </div>
              </div>

              <div className="relative h-56 overflow-hidden rounded-[2rem] border border-gold/25">
                <LuxuryImage src={MEDIA.gardenCourtyard} alt="Campus approach gardens" className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 text-xs text-ivory">{SITE_CONFIG.contact.mapEmbedNote}</p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2.25rem] border border-gold/30 bg-pearl p-8 shadow-luxury sm:p-12">
                <span className="eyebrow"><span className="h-px w-8 bg-gold" />Send a Message</span>
                <h2 className="mt-2 font-serif text-4xl text-emerald-950">Enquiry & Feedback Desk</h2>

                <div className="mt-4 flex items-center gap-2 rounded-xl bg-gold-pale/45 px-4 py-2.5 text-xs text-emerald-950">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold-deep" />
                  <span>Demo Mode — Submissions remain stored locally in your browser.</span>
                </div>

                {sent ? (
                  <div className="py-16 text-center">
                    <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-800" />
                    <h3 className="font-serif text-3xl text-emerald-950">Thank You, {name}</h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
                      Your demo enquiry has been recorded locally. Our guest relations concierge would normally respond promptly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="btn-primary mt-7"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Full Name *</span>
                        <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Phone Number *</span>
                        <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                      </label>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Email</span>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Enquiry Topic</span>
                        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none">
                          <option>General Enquiry</option>
                          <option>Second Opinion</option>
                          <option>Maternity Suite Tour</option>
                          <option>Health Checkup Booking</option>
                          <option>Insurance & Billing</option>
                          <option>International Guest Assistance</option>
                        </select>
                      </label>
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">How may we help? *</span>
                      <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none" />
                    </label>
                    <button type="submit" className="btn-primary w-full py-4">
                      <Send className="h-4 w-4" /> Send Enquiry (Demo)
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
