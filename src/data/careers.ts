export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Fellowship';
  experience: string;
  summary: string;
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-1',
    title: 'Consultant — Interventional Cardiology',
    department: 'Heart & Vascular Institute',
    location: 'Chennai · Main Campus',
    type: 'Full-Time',
    experience: '6–12 years post-DM',
    summary: 'Join a collaborative cardiac team leading complex coronary, structural, and preventive heart care in our hybrid cath lab.',
  },
  {
    id: 'role-2',
    title: 'Senior Critical Care Nurse (ICU / NICU)',
    department: 'Nursing Excellence',
    location: 'Chennai · Main Campus',
    type: 'Full-Time',
    experience: '3+ years ICU / NICU',
    summary: 'Champion gentle, dignity-first bedside nursing in glass-fronted smart critical care suites with 1:1 to 1:2 staffing ratios.',
  },
  {
    id: 'role-3',
    title: 'Clinical Pharmacist & Medication Safety Lead',
    department: 'Pharmacy Services',
    location: 'Chennai · Main Campus',
    type: 'Full-Time',
    experience: '4+ years hospital pharmacy',
    summary: 'Guide inpatient antimicrobial stewardship, discharge medication counselling, and safe automated dispensing protocols.',
  },
  {
    id: 'role-4',
    title: 'Patient Experience Concierge (Tamil & English)',
    department: 'Guest Hospitality',
    location: 'Chennai · Atrium Pavilion',
    type: 'Full-Time',
    experience: '2–5 years luxury hospitality or healthcare',
    summary: 'Greet arriving families with poise, coordinate serene admissions, and bridge communication between clinical teams and guests.',
  },
  {
    id: 'role-5',
    title: 'Neuro-Rehabilitation Physiotherapist',
    department: 'Orthopaedics & Rehab Studio',
    location: 'Chennai · Level 2',
    type: 'Full-Time',
    experience: '3+ years ortho / neuro rehab',
    summary: 'Deliver personalised gait training, post-joint-replacement recovery, and compassionate mobility coaching.',
  },
  {
    id: 'role-6',
    title: 'Clinical Fellowship in Maternal-Fetal Medicine',
    department: 'Mother & Child Sanctuary',
    location: 'Chennai · Garden Wing',
    type: 'Fellowship',
    experience: 'MS / DNB OBG',
    summary: 'A 12-month structured mentorship under senior obstetricians mastering high-risk care and 4D fetal diagnostics.',
  },
];
