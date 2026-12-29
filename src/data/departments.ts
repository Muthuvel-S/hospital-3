import { MEDIA } from './media';

export interface Department {
  id: string;
  slug: string;
  name: string;
  nameTa: string;
  shortTag: string;
  tagline: string;
  description: string;
  image: string;
  icon: string;
  floor: string;
  beds?: string;
  timings: string;
  phoneExt: string;
  leadDoctorId: string;
  highlights: string[];
  procedures: string[];
  facilities: string[];
  featured?: boolean;
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    slug: 'cardiology',
    name: 'Heart & Vascular Institute',
    nameTa: 'இதய & இரத்தநாள மையம்',
    shortTag: 'Cardiology',
    tagline: 'Precision cardiac care from preventive screening to complex interventions.',
    description:
      'Our Heart & Vascular Institute unites interventional cardiologists, cardiothoracic surgeons, and cardiac rehabilitation therapists in a serene wing equipped with hybrid catheterisation suites and round-the-clock chest pain response.',
    image: MEDIA.cardiology,
    icon: 'HeartPulse',
    floor: 'Level 3 · East Wing',
    beds: '48 Cardiac Care & CCU Beds',
    timings: 'OPD: Mon–Sat 8:30 AM – 7:00 PM · 24×7 Emergency',
    phoneExt: 'Ext. 3101',
    leadDoctorId: 'dr-venkatesh-iyer',
    highlights: [
      'Dual-plane hybrid cardiac catheterisation theatre',
      '24×7 primary angioplasty door-to-balloon pathway',
      'Dedicated heart failure & arrhythmia clinic',
      'Restorative phase I–III cardiac rehabilitation lounge',
    ],
    procedures: [
      'Coronary Angiography & Angioplasty',
      'Minimal-Access Valve Repair & TAVI',
      'Coronary Artery Bypass Grafting (CABG)',
      'Pacemaker & ICD Implantation',
      'Preventive Lipid & Heart Risk Assessment',
    ],
    facilities: ['3D Echocardiography', 'CT Coronary Angiogram', 'Cardiac MRI', 'Telemetry Recovery Suites'],
    featured: true,
  },
  {
    id: 'maternity',
    slug: 'maternity-obstetrics',
    name: 'Mother & Child Sanctuary',
    nameTa: 'தாய் & சேய் நல மையம்',
    shortTag: 'Maternity',
    tagline: 'Gentle, evidence-based birthing and family-centred newborn care.',
    description:
      'Crafted like a serene botanical sanctuary, our maternity wing supports mothers from preconception wellness through private LDR birthing suites, Level III NICU readiness, and unhurried postpartum recovery.',
    image: MEDIA.motherBabyCare,
    icon: 'Baby',
    floor: 'Level 4 · Garden Wing',
    beds: '36 Private Birthing & Recovery Suites',
    timings: '24×7 Labour & Obstetric Care',
    phoneExt: 'Ext. 4100',
    leadDoctorId: 'dr-meenakshi-sundaram',
    highlights: [
      'Hotel-styled Labour-Delivery-Recovery (LDR) suites',
      'Level III Neonatal Intensive Care Unit (NICU)',
      'Dedicated midwifery & lactation consultants',
      'High-risk pregnancy & fetal medicine specialists',
    ],
    procedures: [
      'Natural & Gentle Water-Assisted Birthing',
      'Painless Epidural Labour Care',
      'Minimal-Access Gynaecologic Laparoscopy',
      'Comprehensive Antenatal & Anomaly Scans',
      'Postpartum Pelvic Floor Physiotherapy',
    ],
    facilities: ['4D Fetal Ultrasound', 'Private Family Lounge', 'Newborn Photography Corner', 'Warm Nursery'],
    featured: true,
  },
  {
    id: 'neurology',
    slug: 'neurosciences',
    name: 'Centre for Neurosciences',
    nameTa: 'நரம்பியல் சிறப்பு மையம்',
    shortTag: 'Neurology',
    tagline: 'Compassionate brain, spine, and nerve care guided by calm precision.',
    description:
      'Combining 3-Tesla neuroimaging, neuro-navigation theatres, and dedicated stroke response teams, our neurosciences wing cares for acute neurological events as well as memory, migraine, and spine conditions.',
    image: MEDIA.neurology,
    icon: 'Brain',
    floor: 'Level 5 · North Wing',
    beds: '32 Neuro ICU & Step-Down Beds',
    timings: 'OPD: Mon–Sat 9:00 AM – 6:30 PM · 24×7 Stroke Unit',
    phoneExt: 'Ext. 5102',
    leadDoctorId: 'dr-arjun-nair',
    highlights: [
      'Rapid-response acute stroke thrombolysis bay',
      'Microscopic & minimally invasive spine surgery',
      'Video-EEG epilepsy & sleep monitoring suites',
      'Dedicated neuro-rehabilitation & speech therapy',
    ],
    procedures: [
      'Microdiscectomy & Endoscopic Spine Surgery',
      'Stroke Intervention & Rehabilitation',
      'Brain Tumour Neuro-navigation',
      'Movement Disorder & Memory Clinics',
      'Nerve Conduction & EMG Diagnostics',
    ],
    facilities: ['3T Wide-Bore MRI', 'Neuro ICU', 'Sleep Study Suite', 'Robotic Gait Trainer'],
    featured: true,
  },
  {
    id: 'orthopaedics',
    slug: 'orthopaedics-joint-care',
    name: 'Orthopaedics & Joint Renewal',
    nameTa: 'எலும்பு & மூட்டு சிகிச்சை மையம்',
    shortTag: 'Orthopaedics',
    tagline: 'Restoring effortless movement through joint preservation and robotic surgery.',
    description:
      'From sports ligament injuries to tailored knee and hip replacement, our orthopaedic surgeons work beside hydrotherapy and physiotherapy specialists so patients return to active family life with confidence.',
    image: MEDIA.orthopaedics,
    icon: 'Bone',
    floor: 'Level 2 · West Wing',
    beds: '40 Orthopaedic & Rehab Beds',
    timings: 'OPD: Mon–Sat 8:30 AM – 7:30 PM · 24×7 Trauma',
    phoneExt: 'Ext. 2201',
    leadDoctorId: 'dr-karthik-subramanian',
    highlights: [
      'Robotic-assisted knee & hip joint replacement',
      'Arthroscopic sports injury & ACL clinic',
      'Dedicated osteoporosis & geriatric bone health',
      'Sunlit mobility gym & post-op physiotherapy',
    ],
    procedures: [
      'Total Knee & Hip Arthroplasty',
      'Shoulder & Knee Keyhole Arthroscopy',
      'Paediatric Orthopaedic Care',
      'Complex Fracture & Trauma Reconstruction',
      'Non-Surgical Joint Preservation',
    ],
    facilities: ['Modular Laminar-Flow OT', 'Digital Gait Analysis', 'Rehab Studio', 'Bone Densitometry'],
    featured: true,
  },
  {
    id: 'pediatrics',
    slug: 'paediatrics-neonatology',
    name: 'Paediatrics & Child Wellness',
    nameTa: 'குழந்தைகள் நல மையம்',
    shortTag: 'Paediatrics',
    tagline: 'Warm, reassuring spaces crafted to put young hearts and parents at ease.',
    description:
      'Bright organic colours, gentle paediatric nurses, and developmental specialists make every vaccination, wellness check, and acute visit feel reassuring for children from newborns through adolescence.',
    image: MEDIA.pediatrics,
    icon: 'Smile',
    floor: 'Level 4 · East Courtyard',
    beds: '28 Paediatric Suites & PICU',
    timings: 'OPD: Mon–Sat 9:00 AM – 8:00 PM · Sun 9 AM – 1 PM',
    phoneExt: 'Ext. 4208',
    leadDoctorId: 'dr-ananya-krishnan',
    highlights: [
      'Dedicated immunisation lounge & growth tracking',
      'Paediatric Intensive Care Unit (PICU)',
      'Adolescent nutrition & behavioural counselling',
      'Allergy, asthma & paediatric pulmonology care',
    ],
    procedures: [
      'Well-Baby & Developmental Assessments',
      'Complete National & Optional Vaccinations',
      'Paediatric Asthma & Allergy Management',
      'Newborn Jaundice & Premature Care',
      'Child Nutrition & Sleep Guidance',
    ],
    facilities: ['Play-Therapeutic Waiting Zone', 'Level III NICU', 'Paediatric Nebulisation Bay', 'Parent Sleep-In Beds'],
    featured: true,
  },
  {
    id: 'diagnostics',
    slug: 'diagnostic-imaging',
    name: 'Precision Diagnostics & Imaging',
    nameTa: 'துல்லிய பரிசோதனை & கதிரியக்க மையம்',
    shortTag: 'Diagnostics',
    tagline: 'Quiet, rapid, accurate answers designed around patient comfort.',
    description:
      'Wide-bore whisper-quiet MRI, ultra-low-dose CT, digital mammography, and an automated NABL-aligned pathology laboratory deliver clear diagnostic insight with warm hospitality.',
    image: MEDIA.mriDiagnostic,
    icon: 'ScanLine',
    floor: 'Ground Level · Central Pavilion',
    timings: '24×7 Emergency Imaging · Wellness Lab from 6:30 AM',
    phoneExt: 'Ext. 1300',
    leadDoctorId: 'dr-raghavan-menon',
    highlights: [
      '3T ambient-lit wide-bore MRI for anxious patients',
      'Same-day digital report delivery via patient portal',
      'Dedicated serene lounge for fasting blood tests',
      'Ultra-low-dose 256-slice cardiac & chest CT',
    ],
    procedures: [
      '3T MRI & Functional Neuro Imaging',
      '256-Slice CT & Low-Dose Lung Screening',
      '3D Digital Mammography & Ultrasound',
      'Molecular Pathology & Genetic Panels',
      'Executive Preventive Biomarker Screens',
    ],
    facilities: ['Automated Core Lab', 'Ambient MRI Suite', 'Sample Home Collection', 'Digital PACS Archive'],
    featured: true,
  },
  {
    id: 'internal-medicine',
    slug: 'internal-medicine',
    name: 'Internal Medicine & Geriatrics',
    nameTa: 'பொது மருத்துவம் & முதியோர் நலம்',
    shortTag: 'Internal Medicine',
    tagline: 'Unhurried primary care, chronic disease mastery, and dignified senior wellness.',
    description:
      'Our senior physicians act as lifelong health stewards for families—managing diabetes, hypertension, thyroid health, infectious diseases, and multi-condition geriatric care with clarity and warmth.',
    image: MEDIA.consultationRoom,
    icon: 'Stethoscope',
    floor: 'Level 1 · South Wing',
    beds: '50 Medical Suites',
    timings: 'Mon–Sat 8:00 AM – 8:00 PM',
    phoneExt: 'Ext. 1105',
    leadDoctorId: 'dr-lakshmi-narayanan',
    highlights: [
      'Integrated diabetes, thyroid & metabolic clinic',
      'Compassionate senior citizen priority lounges',
      'Coordinated preventive health reviews',
      'Travel medicine & adult immunisations',
    ],
    procedures: [
      'Comprehensive Chronic Disease Management',
      'Geriatric Memory & Mobility Reviews',
      'Fever & Infectious Disease Workup',
      'Master Health Check Consultations',
      'Home-Based Post-Hospital Monitoring',
    ],
    facilities: ['Point-of-Care HbA1c', 'Day-Care Infusion Lounge', 'Wheelchair-Friendly Suites', 'Medication Counselling'],
  },
  {
    id: 'emergency',
    slug: 'emergency-critical-care',
    name: 'Emergency & Critical Care',
    nameTa: 'அவசர சிகிச்சை & தீவிர பராமரிப்பு',
    shortTag: 'Emergency',
    tagline: 'Immediate, calm, protocol-driven lifesaving care every second of the day.',
    description:
      'Featuring a dedicated ambulance arrival court, triage bays, trauma resuscitation rooms, and consultant-led ICUs, our emergency department responds seamlessly 24 hours a day, 365 days a year.',
    image: MEDIA.emergencyCare,
    icon: 'Ambulance',
    floor: 'Ground Level · West Arrival Court',
    beds: '24 Emergency Bays · 46 ICU Beds',
    timings: 'Open 24×7, 365 Days',
    phoneExt: 'Ext. 9108',
    leadDoctorId: 'dr-pradeep-rao',
    highlights: [
      'Dedicated cardiac, stroke & polytrauma bays',
      'GPS-tracked ICU ambulances with paramedics',
      'Bedside point-of-care ultrasound & blood gas lab',
      'Quiet family waiting & counselling sanctuary',
    ],
    procedures: [
      'Acute Cardiac & Stroke Resuscitation',
      'Polytrauma & Orthopaedic Stabilisation',
      'Paediatric & Obstetric Emergencies',
      'Critical Care Ventilation & ECMO Support',
      'Toxicology & Urgent Poison Management',
    ],
    facilities: ['Negative-Pressure Isolation Bays', 'Direct Elevator to OT & Cath Lab', '24×7 Trauma Surgeons', 'In-House Blood Bank'],
  },
  {
    id: 'gastro',
    slug: 'gastroenterology',
    name: 'Digestive & Liver Sciences',
    nameTa: 'செரிமான & கல்லீரல் மையம்',
    shortTag: 'Gastroenterology',
    tagline: 'Gentle endoscopic diagnostics and holistic digestive wellness.',
    description:
      'Offering sedated painless endoscopy suites, dedicated liver clinics, and collaborative clinical nutritionists, our digestive wing treats acute and chronic GI conditions with discretion and comfort.',
    image: MEDIA.laboratory,
    icon: 'Activity',
    floor: 'Level 2 · East Wing',
    beds: '24 Short-Stay & Recovery Bays',
    timings: 'Mon–Sat 8:30 AM – 6:30 PM',
    phoneExt: 'Ext. 2109',
    leadDoctorId: 'dr-divya-balachandran',
    highlights: [
      'High-definition painless endoscopy & colonoscopy',
      'Comprehensive fatty liver & hepatology clinic',
      'Integrated GI nutrition & lifestyle coaching',
      'Day-care therapeutic endoscopy recovery rooms',
    ],
    procedures: [
      'Diagnostic & Therapeutic Endoscopy',
      'ERCP & Biliary Stone Management',
      'IBD & Gut Microbiome Care',
      'Liver FibroScan & Elastography',
      'Minimally Invasive GI Surgery',
    ],
    facilities: ['FibroScan Suite', 'Automated Scope Reprocessing', 'Private Prep Rooms', 'Clinical Dietetics'],
  },
];

export const getDepartmentBySlug = (slug: string) =>
  DEPARTMENTS.find((d) => d.slug === slug);
