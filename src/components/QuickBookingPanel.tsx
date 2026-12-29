import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Phone, Stethoscope, User } from 'lucide-react';
import { DEPARTMENTS } from '../data/departments';
import { DOCTORS } from '../data/doctors';
import { useLanguage } from '../i18n/LanguageContext';

export function QuickBookingPanel() {
  const { lang, t } = useLanguage();
  const [departmentId, setDepartmentId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredDoctors = useMemo(() => {
    if (!departmentId) return DOCTORS;
    return DOCTORS.filter((d) => d.departmentId === departmentId);
  }, [departmentId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `SRH-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('srh-demo-bookings') || '[]');
      existing.unshift({ ref, departmentId, doctorId, date, name, phone, createdAt: new Date().toISOString() });
      localStorage.setItem('srh-demo-bookings', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
    setSubmittedRef(ref);
  };

  return (
    <section className="relative z-20 pt-2 pb-10 lg:pt-4 lg:pb-12">
      <div className="container-luxury">
        <div className="rounded-[1.75rem] border border-emerald-900/12 bg-white p-5 shadow-luxury-lg sm:p-7 lg:p-8">
          {submittedRef ? (
            <div className="flex flex-col items-center justify-between gap-5 py-2 text-center md:flex-row md:text-left">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-900">
                  <CheckCircle2 className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                    Ref · {submittedRef}
                  </p>
                  <h3 className="font-serif text-2xl text-emerald-950">{t.quickBooking.confirmedTitle}</h3>
                  <p className="mt-1 max-w-xl text-sm text-ink-soft">{t.quickBooking.confirmedBody}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setName('');
                  setPhone('');
                }}
                className="btn-outline-dark shrink-0"
              >
                {t.quickBooking.bookAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-gold" />
                    {t.quickBooking.badge}
                  </span>
                  <h2 className="mt-1.5 font-serif text-2xl text-emerald-950 sm:text-3xl">
                    {t.quickBooking.title}
                  </h2>
                </div>
                <p className="text-xs text-ink-muted">{t.quickBooking.demoNote}</p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    <Stethoscope className="h-3.5 w-3.5 text-emerald-700" />
                    {t.quickBooking.department}
                  </span>
                  <select
                    required
                    value={departmentId}
                    onChange={(e) => {
                      setDepartmentId(e.target.value);
                      setDoctorId('');
                    }}
                    className="w-full rounded-xl border border-emerald-900/15 bg-ivory px-3 py-2.5 text-sm text-ink focus:border-emerald-700 focus:bg-white focus:outline-none"
                  >
                    <option value="">{t.quickBooking.selectDepartment}</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {lang === 'en' ? dept.shortTag : dept.nameTa}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    <User className="h-3.5 w-3.5 text-emerald-700" />
                    {t.quickBooking.doctor}
                  </span>
                  <select
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full rounded-xl border border-emerald-900/15 bg-ivory px-3 py-2.5 text-sm text-ink focus:border-emerald-700 focus:bg-white focus:outline-none"
                  >
                    <option value="">{t.quickBooking.anySpecialist}</option>
                    {filteredDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                    {t.quickBooking.date}
                  </span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-emerald-900/15 bg-ivory px-3 py-2.5 text-sm text-ink focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {t.quickBooking.name}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.quickBooking.namePlaceholder}
                    className="w-full rounded-xl border border-emerald-900/15 bg-ivory px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    <Phone className="h-3.5 w-3.5 text-emerald-700" />
                    {t.quickBooking.phone}
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.quickBooking.phonePlaceholder}
                    className="w-full rounded-xl border border-emerald-900/15 bg-ivory px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </label>

                <div className="flex items-end sm:col-span-2 lg:col-span-1">
                  <button type="submit" className="btn-primary h-[42px] w-full whitespace-nowrap px-4">
                    {t.quickBooking.submit}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
