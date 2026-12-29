export interface HealthPackage {
  id: string;
  name: string;
  subtitle: string;
  tier: 'Essential' | 'Signature' | 'Executive' | 'Family' | 'Senior' | 'Women';
  price: number;
  priceDisplay: string;
  duration: string;
  recommendedFor: string;
  popular?: boolean;
  testsCount: number;
  features: {
    bloodProfile: boolean;
    cardiacEcho: boolean;
    treadmillECG: boolean;
    abdominalUltrasound: boolean;
    chestXRay: boolean;
    thyroidVitamin: boolean;
    cancerMarkers: boolean;
    boneDensity: boolean;
    dietitianReview: boolean;
    loungeBreakfast: boolean;
  };
  includedTests: string[];
  consultations: string[];
}

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'vital-essentials',
    name: 'Essential Wellness Screen',
    subtitle: 'Foundational annual prevention for adults',
    tier: 'Essential',
    price: 3900,
    priceDisplay: '₹3,900',
    duration: '2.5 Hours',
    recommendedFor: 'Young adults aged 20–35 seeking a calm yearly baseline',
    testsCount: 42,
    features: {
      bloodProfile: true,
      cardiacEcho: false,
      treadmillECG: true,
      abdominalUltrasound: false,
      chestXRay: true,
      thyroidVitamin: true,
      cancerMarkers: false,
      boneDensity: false,
      dietitianReview: false,
      loungeBreakfast: true,
    },
    includedTests: [
      'Complete Blood Count & ESR',
      'Fasting Blood Sugar & HbA1c',
      'Lipid Profile & Liver Function',
      'Kidney Function & Electrolytes',
      'Thyroid Profile (TSH) & Vitamin D',
      'Resting ECG & Digital Chest X-Ray',
    ],
    consultations: ['Senior Internal Medicine Physician Review'],
  },
  {
    id: 'emerald-executive',
    name: 'Emerald Executive Master',
    subtitle: 'Our signature head-to-toe preventive sanctuary',
    tier: 'Executive',
    price: 8900,
    priceDisplay: '₹8,900',
    duration: '4 Hours',
    recommendedFor: 'Working professionals aged 35–55 balancing demanding schedules',
    popular: true,
    testsCount: 74,
    features: {
      bloodProfile: true,
      cardiacEcho: true,
      treadmillECG: true,
      abdominalUltrasound: true,
      chestXRay: true,
      thyroidVitamin: true,
      cancerMarkers: true,
      boneDensity: false,
      dietitianReview: true,
      loungeBreakfast: true,
    },
    includedTests: [
      'Extended Metabolic, Renal & Hepatic Panels',
      'Full Thyroid (T3, T4, TSH), B12 & Vitamin D',
      '2D Echocardiography & Treadmill Stress Test',
      'Whole Abdomen & Pelvis Ultrasound',
      'Pulmonary Function Test & Chest X-Ray',
      'Core Preventive Tumour Markers',
    ],
    consultations: [
      'Senior Physician & Cardiologist Review',
      'Clinical Dietitian & Lifestyle Session',
    ],
  },
  {
    id: 'womens-grace',
    name: 'Women’s Grace & Vitality',
    subtitle: 'Dedicated hormonal, heart & breast health check',
    tier: 'Women',
    price: 7500,
    priceDisplay: '₹7,500',
    duration: '3.5 Hours',
    recommendedFor: 'Women aged 28+ embracing proactive wellness at every stage',
    testsCount: 62,
    features: {
      bloodProfile: true,
      cardiacEcho: false,
      treadmillECG: true,
      abdominalUltrasound: true,
      chestXRay: false,
      thyroidVitamin: true,
      cancerMarkers: true,
      boneDensity: true,
      dietitianReview: true,
      loungeBreakfast: true,
    },
    includedTests: [
      'Iron Studies, Ferritin, Calcium & Vitamin D',
      'Complete Thyroid & Hormonal Balance Panel',
      'Breast Ultrasound / 3D Mammography (40+)',
      'Pap Smear & Pelvic Health Screening',
      'DEXA Bone Density Assessment',
      'Lipid, Sugar & Kidney Profile',
    ],
    consultations: [
      'Senior Gynaecologist Consultation',
      'Women’s Nutrition & Wellness Coach',
    ],
  },
  {
    id: 'silver-serenity',
    name: 'Senior Serenity Care',
    subtitle: 'Unhurried geriatric review with priority lounge',
    tier: 'Senior',
    price: 9800,
    priceDisplay: '₹9,800',
    duration: '4.5 Hours',
    recommendedFor: 'Parents and seniors aged 60+ with gentle escorted care',
    testsCount: 82,
    features: {
      bloodProfile: true,
      cardiacEcho: true,
      treadmillECG: true,
      abdominalUltrasound: true,
      chestXRay: true,
      thyroidVitamin: true,
      cancerMarkers: true,
      boneDensity: true,
      dietitianReview: true,
      loungeBreakfast: true,
    },
    includedTests: [
      'Complete Cardiac Echo, ECG & Carotid Doppler',
      'DEXA Bone Health & Fall-Risk Mobility Screen',
      'Memory, Sleep & Thyroid-Vitamin Profile',
      'Prostate (PSA) / Mammography Screening',
      'Comprehensive Eye & Hearing Check',
      'Renal, Diabetes & Electrolyte Monitoring',
    ],
    consultations: [
      'Geriatric Specialist & Cardiologist Review',
      'Physiotherapy Mobility Consultation',
    ],
  },
  {
    id: 'royal-cardiac',
    name: 'Royal Heart Renewal',
    subtitle: 'Deep cardiovascular clarity & risk mapping',
    tier: 'Signature',
    price: 11500,
    priceDisplay: '₹11,500',
    duration: '4.5 Hours',
    recommendedFor: 'Individuals with family heart history, stress, or diabetes',
    testsCount: 68,
    features: {
      bloodProfile: true,
      cardiacEcho: true,
      treadmillECG: true,
      abdominalUltrasound: true,
      chestXRay: true,
      thyroidVitamin: true,
      cancerMarkers: false,
      boneDensity: false,
      dietitianReview: true,
      loungeBreakfast: true,
    },
    includedTests: [
      'Apolipoprotein A1/B, Lp(a) & hs-CRP Markers',
      '3D Echocardiography & Stress Treadmill Test',
      'Non-Invasive CT Calcium Score Screening',
      'Carotid Intima-Media Thickness Doppler',
      'HbA1c, Renal Microalbumin & Lipid Panel',
      'Whole Abdomen Screening',
    ],
    consultations: [
      'Chief Cardiologist Consultation',
      'Cardiac Nutrition & Rehab Plan',
    ],
  },
  {
    id: 'family-harmony',
    name: 'Family Harmony Duo',
    subtitle: 'Couples’ preventive retreat hosted in a private bay',
    tier: 'Family',
    price: 14900,
    priceDisplay: '₹14,900',
    duration: '4 Hours',
    recommendedFor: 'Couples (2 adults) booking an annual health day together',
    testsCount: 110,
    features: {
      bloodProfile: true,
      cardiacEcho: true,
      treadmillECG: true,
      abdominalUltrasound: true,
      chestXRay: true,
      thyroidVitamin: true,
      cancerMarkers: true,
      boneDensity: true,
      dietitianReview: true,
      loungeBreakfast: true,
    },
    includedTests: [
      'Full Executive Profiles for Two Adults',
      'Tailored Gender-Specific Cancer & Hormonal Screens',
      'Cardiac Screening & Whole Abdomen Ultrasound',
      'Shared Private Wellness Suite & Warm South Indian Breakfast',
      'Unified Family Physician Action Plan',
    ],
    consultations: [
      'Senior Physician Review for Both Partners',
      'Joint Family Nutrition Consultation',
    ],
  },
];

export const PACKAGE_FEATURE_LABELS: { key: keyof HealthPackage['features']; label: string }[] = [
  { key: 'bloodProfile', label: 'Complete Blood & Metabolic Profile' },
  { key: 'thyroidVitamin', label: 'Thyroid, Vitamin D & B12' },
  { key: 'treadmillECG', label: 'ECG / Cardiac Stress Screening' },
  { key: 'cardiacEcho', label: '2D / 3D Echocardiography' },
  { key: 'abdominalUltrasound', label: 'Abdomen & Pelvis Ultrasound' },
  { key: 'chestXRay', label: 'Digital Chest Imaging' },
  { key: 'cancerMarkers', label: 'Preventive Cancer Markers' },
  { key: 'boneDensity', label: 'DEXA Bone Density' },
  { key: 'dietitianReview', label: 'Clinical Dietitian Session' },
  { key: 'loungeBreakfast', label: 'Private Lounge & Breakfast' },
];
