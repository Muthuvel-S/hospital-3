export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Insurance' | 'Visiting' | 'Diagnostics' | 'Rooms' | 'Emergency';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How do I book an appointment with a specialist?',
    answer:
      'You can request a consultation through our Quick Appointment panel on the homepage, the multi-step Booking page, or by calling our concierge desk. Note that this showcase runs in demo mode, so bookings are stored locally for demonstration.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'Can I book a same-day consultation or second opinion?',
    answer:
      'Yes. We reserve daily priority slots across Internal Medicine, Paediatrics, Cardiology, and Orthopaedics. Dedicated second-opinion dossiers can also be coordinated with our senior department chairs.',
  },
  {
    id: 'faq-3',
    category: 'Insurance',
    question: 'Which cashless insurance providers and TPAs are supported?',
    answer:
      'Sri Rajalaksmi Hospital partners with over 30 leading health insurers and Third-Party Administrators (TPAs) — illustrative list available on our Insurance page. Our financial counselling desk assists with pre-authorisation documentation before admission.',
  },
  {
    id: 'faq-4',
    category: 'Insurance',
    question: 'What documents should I bring for cashless admission?',
    answer:
      'Please carry your active insurer e-card, a valid government photo ID (Aadhaar / Passport / PAN), the treating physician’s admission advice note, and any recent diagnostic reports or policy renewal papers.',
  },
  {
    id: 'faq-5',
    category: 'Visiting',
    question: 'What are the visiting hours for inpatient suites and ICUs?',
    answer:
      'Inpatient suites welcome quiet family visits from 10:00 AM to 1:00 PM and 4:00 PM to 7:30 PM. To protect rest and infection control, ICU briefing and bedside visits are gently paced in short slots guided by the duty intensivist.',
  },
  {
    id: 'faq-6',
    category: 'Visiting',
    question: 'Is valet parking and wheelchair assistance available?',
    answer:
      'Yes. Complimentary valet arrival operates at the main ivory porte-cochère, with dedicated shaded drop-off bays for senior citizens, expectant mothers, and wheelchair-assisted guests.',
  },
  {
    id: 'faq-7',
    category: 'Diagnostics',
    question: 'How soon are preventive health checkup and lab reports delivered?',
    answer:
      'Most routine blood panels and X-rays are ready within 3 to 4 hours, enabling same-day physician reviews during your health checkup. MRI and specialised molecular panels are typically delivered digitally within 12–24 hours.',
  },
  {
    id: 'faq-8',
    category: 'Diagnostics',
    question: 'Should I fast before my master health checkup?',
    answer:
      'We recommend 10–12 hours of overnight fasting with plain water allowed before morning blood sugar and lipid screening. After sample collection, a warm South Indian breakfast is served in our serene wellness lounge.',
  },
  {
    id: 'faq-9',
    category: 'Rooms',
    question: 'Can a family companion stay overnight in private suites?',
    answer:
      'Every Deluxe Room, Executive Suite, Lotus LDR Maternity Suite, and Royal Garden Suite includes ergonomic overnight companion seating or a separate daybed, along with linen and meal options.',
  },
  {
    id: 'faq-10',
    category: 'Emergency',
    question: 'Is the Emergency Department & Pharmacy open 24×7?',
    answer:
      'Yes. Our emergency resuscitation bays, trauma surgeons, critical care specialists, emergency CT/MRI imaging, blood bank, and main pharmacy operate round-the-clock, 365 days a year.',
  },
];
