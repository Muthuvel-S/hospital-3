import { MEDIA } from './media';

export interface TourHotspot {
  id: string;
  label: string;
  labelTa: string;
  floor: string;
  zone: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  image: string;
  summary: string;
  details: string[];
  timings: string;
  routeLink: string;
  routeLabel: string;
}

export const TOUR_HOTSPOTS: TourHotspot[] = [
  {
    id: 'reception',
    label: 'Main Reception',
    labelTa: 'முதன்மை வரவேற்பு',
    floor: 'Ground Floor · Atrium',
    zone: 'Welcome Pavilion',
    position: [0, 1.3, 4.9],
    cameraPos: [0.5, 4.8, 13.5],
    cameraTarget: [0, 1.3, 3.8],
    image: MEDIA.receptionAtrium,
    summary:
      'A double-height travertine and emerald-marble sanctuary bathed in natural skylight, offering valet arrival, serene seating, and effortless digital check-in.',
    details: ['Valet drop-off & wheelchair concierges', 'Multilingual guest relations desk', 'Quiet garden coffee lounge'],
    timings: '24×7 Concierge Desk',
    routeLink: '/contact',
    routeLabel: 'Plan Your Visit',
  },
  {
    id: 'emergency',
    label: 'Emergency Department',
    labelTa: 'அவசர சிகிச்சை பிரிவு',
    floor: 'Ground Floor · West Wing',
    zone: 'Rapid Care',
    position: [-5.8, 1.25, 2.2],
    cameraPos: [-13.5, 5.2, 8.2],
    cameraTarget: [-5.4, 1.2, 1.8],
    image: MEDIA.emergencyCare,
    summary:
      'Independent ambulance arrival bay with direct corridor access to CT imaging, cardiac catheterisation, and trauma operating theatres.',
    details: ['24 resuscitation & triage bays', 'Dedicated stroke & chest-pain pathway', 'GPS-tracked ACLS ambulance fleet'],
    timings: 'Open 24×7 · 365 Days',
    routeLink: '/departments/emergency-critical-care',
    routeLabel: 'Emergency Details',
  },
  {
    id: 'diagnostics',
    label: 'Diagnostic Centre',
    labelTa: 'பரிசோதனை மையம்',
    floor: 'Ground Floor · East Wing',
    zone: 'Precision Imaging',
    position: [5.9, 1.3, 2.1],
    cameraPos: [13.5, 5.5, 8.5],
    cameraTarget: [5.5, 1.2, 1.8],
    image: MEDIA.mriDiagnostic,
    summary:
      'Ambient-lit 3T wide-bore MRI, ultra-low-dose CT, ultrasound suites, and an automated pathology lab designed to calm anxious patients.',
    details: ['Same-day digital report portal', 'Dedicated serene wellness lounge', '3D mammography & cardiac CT'],
    timings: '6:30 AM – 9:00 PM · 24×7 Emergency Imaging',
    routeLink: '/departments/diagnostic-imaging',
    routeLabel: 'Diagnostics Wing',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy',
    labelTa: 'மருந்தகம்',
    floor: 'Ground Floor · Courtyard Arcade',
    zone: 'Apothecary',
    position: [3.2, 1.15, 4.1],
    cameraPos: [8.5, 4.5, 12.2],
    cameraTarget: [2.8, 1.1, 3.6],
    image: MEDIA.pharmacy,
    summary:
      'Climate-controlled 24-hour hospital pharmacy with clinical pharmacist counselling, cold-chain assurance, and home refill delivery.',
    details: ['Barcoded medication safety verification', 'Private counselling counter', 'Home delivery across Chennai (sample)'],
    timings: 'Open 24×7',
    routeLink: '/patient-information',
    routeLabel: 'Patient Services',
  },
  {
    id: 'consultation',
    label: 'Consultation Rooms',
    labelTa: 'மருத்துவர் ஆலோசனை அறைகள்',
    floor: 'Level 1 · South Terrace',
    zone: 'Outpatient Wing',
    position: [-2.4, 2.85, 3.4],
    cameraPos: [-8.5, 6.2, 12.5],
    cameraTarget: [-2.2, 2.8, 2.8],
    image: MEDIA.consultationRoom,
    summary:
      'Warm daylight-filled suites with acoustic privacy, unhurried 20-minute appointments, and serene family waiting balconies overlooking greenery.',
    details: ['42 private specialist consultation suites', 'Senior citizen priority lounges', 'Paperless electronic health records'],
    timings: 'Mon–Sat · 8:00 AM – 8:00 PM',
    routeLink: '/specialists',
    routeLabel: 'Meet Specialists',
  },
  {
    id: 'ot',
    label: 'Operation Theatre',
    labelTa: 'அறுவை சிகிச்சை அரங்கம்',
    floor: 'Level 2 · Central Core',
    zone: 'Surgical Suites',
    position: [0.4, 4.35, 1.8],
    cameraPos: [8.8, 8.8, 10.6],
    cameraTarget: [0.4, 4.2, 1.4],
    image: MEDIA.operatingTheatre,
    summary:
      'Twelve modular HEPA laminar-airflow surgical suites including hybrid cardiac and robotic-assisted orthopaedic theatres.',
    details: ['ISO Class 5 ultra-clean airflow', '4K minimally invasive laparoscopy booms', 'Family live status updates'],
    timings: '24×7 Surgical Readiness',
    routeLink: '/departments/orthopaedics-joint-care',
    routeLabel: 'Surgical Excellence',
  },
  {
    id: 'icu',
    label: 'ICU',
    labelTa: 'தீவிர சிகிச்சை பிரிவு',
    floor: 'Level 3 · North Wing',
    zone: 'Critical Care',
    position: [-4.6, 4.4, -0.6],
    cameraPos: [-13.2, 8.2, 5.5],
    cameraTarget: [-4.4, 4.2, -0.8],
    image: MEDIA.icuWard,
    summary:
      'Single-occupancy glass-fronted critical care suites with natural daylight to prevent delirium, 1:1 nursing, and serene family briefing rooms.',
    details: ['46 glass-isolated smart ICU beds', '24×7 bedside intensivists', 'Circadian lighting & quiet acoustic ceilings'],
    timings: '24×7 Care · Guided Visiting Slots',
    routeLink: '/departments/emergency-critical-care',
    routeLabel: 'Critical Care Info',
  },
  {
    id: 'maternity',
    label: 'Maternity Ward',
    labelTa: 'மகப்பேறு பிரிவு',
    floor: 'Level 4 · Garden Wing',
    zone: 'Mother & Child',
    position: [4.2, 5.85, 0.8],
    cameraPos: [13.8, 9.6, 7.6],
    cameraTarget: [4.0, 5.6, 0.6],
    image: MEDIA.motherBabyCare,
    summary:
      'Botanical-inspired Labour-Delivery-Recovery suites paired with Level III NICU readiness and dedicated lactation & family bonding lounges.',
    details: ['Private LDR birthing sanctuaries', 'Level III NICU beside labour wing', 'Midwifery & prenatal wellness classes'],
    timings: '24×7 Maternity & Neonatal Team',
    routeLink: '/maternity-care',
    routeLabel: 'Maternity Sanctuary',
  },
  {
    id: 'private-rooms',
    label: 'Private Rooms',
    labelTa: 'தனிப்பட்ட சிறப்பு அறைகள்',
    floor: 'Level 5 · Sky Garden',
    zone: 'Royal Suites',
    position: [-0.8, 7.35, -0.2],
    cameraPos: [9.5, 11.8, 11.8],
    cameraTarget: [-0.6, 7.1, -0.2],
    image: MEDIA.privateSuite,
    summary:
      'Top-floor recovery suites surrounded by landscaped sky terraces, blending five-star residential calm with discreet hospital-grade safety.',
    details: ['Royal Garden & Emerald Executive suites', 'Organic linens & curated healing cuisine', 'Private landscaped healing balconies'],
    timings: 'Inpatient Sanctuary · 24×7 Concierge',
    routeLink: '/rooms',
    routeLabel: 'Explore Suites',
  },
];
