import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Check, CheckCircle2, Clock, ShieldCheck, Stethoscope, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LUXURY_EASE, PageTransition } from '../components/MotionPrimitives';
import { LuxuryImage } from '../components/LuxuryImage';
import { DEPARTMENTS } from '../data/departments';
import { DOCTORS } from '../data/doctors';
import { MEDIA } from '../data/media';

const TIME_SLOTS = ['09:00 AM', '09:45 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:15 PM', '04:30 PM', '05:45 PM'];
const STEPS = ['Department', 'Specialist', 'Date & Slot', 'Guest Details'];

export function BookAppointmentPage() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [departmentId, setDepartmentId] = useState(params.get('department') || '');
  const [doctorId, setDoctorId] = useState(params.get('doctor') || '');
  const [visitType, setVisitType] = useState<'In-Person' | 'Video Second Opinion'>('In-Person');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [slot, setSlot] = useState(TIME_SLOTS[1]);
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (params.get('department') && params.get('doctor')) {
      setStep(2);
    } else if (params.get('department')) {
      setStep(1);
    }
  }, [params]);

  const deptDoctors = useMemo(
    () => (departmentId ? DOCTORS.filter((d) => d.departmentId === departmentId) : DOCTORS),
    [departmentId]
  );

  const chosenDept = DEPARTMENTS.find((d) => d.id === departmentId);
  const chosenDoctor = DOCTORS.find((d) => d.id === doctorId);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `SRH-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      ref,
      department: chosenDept?.name || 'General Consultation',
      doctor: chosenDoctor?.name || 'First Available Senior Specialist',
      visitType,
      date,
      slot,
      patientName,
      age,
      phone,
      email,
      notes,
      createdAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem('srh-demo-bookings') || '[]');
      localStorage.setItem('srh-demo-bookings', JSON.stringify([record, ...prev].slice(0, 25)));
    } catch {
      // ignore storage errors
    }
    setBookingRef(ref);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Concierge Reservations"
        title="Book a calm, unhurried consultation."
        subtitle="Select your speciality, preferred physician, and convenient slot. All bookings run safely in local demo mode."
        image={MEDIA.receptionAtrium}
        breadcrumbs={[{ label: 'Book Appointment' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury max-w-5xl">
          {/* Demo Mode Notice */}
          <div className="mb-8 flex items-center gap-3 rounded-2xl border border-gold/40 bg-gold-pale/45 px-5 py-3 text-xs text-emerald-950">
            <ShieldCheck className="h-4 w-4 shrink-0 text-gold-deep" />
            <span>
              <strong>Demo Mode:</strong> Appointments are saved only inside your browser storage for showcase purposes — no data is transmitted externally.
            </span>
          </div>

          {bookingRef ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[2.25rem] border border-gold/35 bg-pearl p-8 text-center shadow-luxury-lg sm:p-14"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-900 text-gold-light">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="eyebrow justify-center">Booking Reference · {bookingRef}</p>
              <h2 className="mt-3 font-serif text-4xl text-emerald-950">Demo Appointment Confirmed</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
                Thank you, <strong>{patientName}</strong>. In a live hospital environment, our concierge desk would send a gentle SMS & WhatsApp confirmation shortly.
              </p>

              <div className="mx-auto mt-8 grid max-w-2xl gap-4 rounded-3xl border border-gold/25 bg-ivory-warm p-6 text-left text-sm sm:grid-cols-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Department</p>
                  <p className="font-serif text-lg text-emerald-950">{chosenDept?.name || 'General Consultation'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Specialist</p>
                  <p className="font-serif text-lg text-emerald-950">{chosenDoctor?.name || 'First Available Senior Consultant'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Date & Time</p>
                  <p className="font-medium text-emerald-950">{date} · {slot}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Visit Mode</p>
                  <p className="font-medium text-emerald-950">{visitType}</p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setBookingRef(null);
                    setStep(0);
                    setDepartmentId('');
                    setDoctorId('');
                    setPatientName('');
                    setPhone('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="btn-primary"
                >
                  Book Another Slot
                </button>
                <Link to="/" className="btn-outline-dark">Return Home</Link>
              </div>
            </motion.div>
          ) : (
            <div className="overflow-hidden rounded-[2.25rem] border border-gold/25 bg-pearl shadow-luxury-lg">
              {/* Stepper Header */}
              <div className="border-b border-gold/20 bg-ivory-warm px-6 py-5 sm:px-10">
                <div className="flex items-center justify-between gap-2 overflow-x-auto">
                  {STEPS.map((label, idx) => {
                    const done = idx < step;
                    const active = idx === step;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => idx <= step && setStep(idx)}
                        className="flex shrink-0 items-center gap-2.5 text-left"
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                            done
                              ? 'bg-emerald-900 text-gold-light'
                              : active
                              ? 'bg-gold text-emerald-950'
                              : 'border border-gold/40 bg-pearl text-ink-muted'
                          }`}
                        >
                          {done ? <Check className="h-4 w-4" /> : idx + 1}
                        </span>
                        <span className={`text-xs uppercase tracking-[0.16em] ${active ? 'font-semibold text-emerald-950' : 'text-ink-muted'}`}>
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleConfirm} className="p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    >
                      <h2 className="flex items-center gap-2 font-serif text-3xl text-emerald-950">
                        <Stethoscope className="h-6 w-6 text-gold-deep" /> Choose a Department
                      </h2>
                      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                        {DEPARTMENTS.map((dept) => {
                          const selected = departmentId === dept.id;
                          return (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => {
                                setDepartmentId(dept.id);
                                setDoctorId('');
                              }}
                              className={`rounded-2xl border p-5 text-left transition-all ${
                                selected
                                  ? 'border-emerald-900 bg-emerald-950 text-ivory shadow-soft'
                                  : 'border-gold/25 bg-ivory/60 hover:border-gold hover:bg-ivory'
                              }`}
                            >
                              <p className={`text-[10px] uppercase tracking-[0.2em] ${selected ? 'text-gold-light' : 'text-gold-deep'}`}>
                                {dept.shortTag}
                              </p>
                              <p className="mt-1 font-serif text-lg">{dept.name}</p>
                              <p className={`mt-1 text-xs ${selected ? 'text-ivory/72' : 'text-ink-muted'}`}>{dept.floor}</p>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    >
                      <h2 className="flex items-center gap-2 font-serif text-3xl text-emerald-950">
                        <User className="h-6 w-6 text-gold-deep" /> Select Your Specialist
                      </h2>
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setDoctorId('')}
                          className={`rounded-2xl border p-5 text-left transition-all ${
                            doctorId === ''
                              ? 'border-emerald-900 bg-emerald-950 text-ivory'
                              : 'border-gold/25 bg-ivory/60 hover:border-gold'
                          }`}
                        >
                          <p className="font-serif text-xl">First Available Senior Specialist</p>
                          <p className={`mt-1 text-xs ${doctorId === '' ? 'text-ivory/75' : 'text-ink-muted'}`}>
                            Fastest consultation slot within {chosenDept?.shortTag || 'selected speciality'}.
                          </p>
                        </button>
                        {deptDoctors.map((doc) => {
                          const active = doctorId === doc.id;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setDoctorId(doc.id)}
                              className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                                active
                                  ? 'border-emerald-900 bg-emerald-950 text-ivory'
                                  : 'border-gold/25 bg-ivory/60 hover:border-gold'
                              }`}
                            >
                              <LuxuryImage src={doc.image} alt={doc.name} className="h-16 w-16 shrink-0 rounded-2xl" imgClassName="object-top" />
                              <div>
                                <p className="font-serif text-lg">{doc.name}</p>
                                <p className={`text-xs ${active ? 'text-gold-light' : 'text-gold-deep'}`}>{doc.qualifications}</p>
                                <p className={`mt-0.5 text-[11px] ${active ? 'text-ivory/72' : 'text-ink-muted'}`}>{doc.days}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="space-y-6"
                    >
                      <h2 className="flex items-center gap-2 font-serif text-3xl text-emerald-950">
                        <Calendar className="h-6 w-6 text-gold-deep" /> Pick Date, Time & Visit Mode
                      </h2>

                      <div className="flex flex-wrap gap-3">
                        {(['In-Person', 'Video Second Opinion'] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setVisitType(mode)}
                            className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                              visitType === mode
                                ? 'bg-emerald-900 text-ivory'
                                : 'border border-gold/35 bg-ivory text-ink-soft hover:border-gold'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <label className="block">
                          <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-ink-muted">Preferred Date</span>
                          <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full rounded-2xl border border-gold/35 bg-ivory px-4 py-3.5 text-sm focus:border-emerald-900 focus:outline-none"
                          />
                        </label>

                        <div>
                          <span className="mb-2 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-ink-muted">
                            <Clock className="h-3.5 w-3.5 text-gold-deep" /> Preferred Slot
                          </span>
                          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                            {TIME_SLOTS.map((ts) => (
                              <button
                                key={ts}
                                type="button"
                                onClick={() => setSlot(ts)}
                                className={`rounded-xl border py-2.5 text-xs font-medium transition-all ${
                                  slot === ts
                                    ? 'border-emerald-900 bg-emerald-900 text-ivory'
                                    : 'border-gold/25 bg-ivory/60 text-ink-soft hover:border-gold'
                                }`}
                              >
                                {ts}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="space-y-5"
                    >
                      <h2 className="font-serif text-3xl text-emerald-950">Guest & Contact Details</h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Patient Full Name *</span>
                          <input
                            type="text"
                            required
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="e.g. Subashini Raman"
                            className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Age</span>
                          <input
                            type="number"
                            min={0}
                            max={120}
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="Years"
                            className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Mobile Number *</span>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Email (Optional)</span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none"
                          />
                        </label>
                      </div>
                      <label className="block">
                        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-ink-muted">Symptoms or Comfort Notes (Optional)</span>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Let us know if wheelchair assistance or Tamil-speaking concierge support would help."
                          className="w-full rounded-2xl border border-gold/30 bg-ivory px-4 py-3 text-sm focus:border-emerald-900 focus:outline-none"
                        />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="mt-10 flex items-center justify-between border-t border-gold/20 pt-6">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="btn-outline-dark disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous
                  </button>

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(3, s + 1))}
                      disabled={step === 0 && !departmentId}
                      className="btn-primary disabled:opacity-40 disabled:pointer-events-none"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button type="submit" className="btn-gold">
                      Confirm Demo Booking <CheckCircle2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
