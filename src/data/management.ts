import { MEDIA } from './media';

export interface LeaderProfile {
  id: string;
  name: string;
  title: string;
  credentials: string;
  image: string;
  message: string;
  tenure: string;
}

export const LEADERSHIP: LeaderProfile[] = [
  {
    id: 'leader-founder',
    name: 'Dr. S. Rajagopalan',
    title: 'Founder & Chairman Emeritus',
    credentials: 'MBBS, MS, FRCS (Edin.)',
    image: MEDIA.doctorPortrait5,
    tenure: 'Founded the Sanctuary · 1998',
    message:
      'Twenty-eight years ago, we began with twenty beds and a simple vow: never let clinical greatness eclipse human tenderness. Every quiet corridor, sunlit window, and unhurried conversation today honours that founding promise.',
  },
  {
    id: 'leader-md',
    name: 'Mrs. Revathi Sundar',
    title: 'Managing Director & Trustee',
    credentials: 'MBA (Healthcare), Stanford GSB Exec.',
    image: MEDIA.doctorPortrait6,
    tenure: 'Stewarding Vision & Patient Experience',
    message:
      'Families arrive carrying vulnerability and hope. Our responsibility is to wrap international clinical rigor inside the peace, warmth, and grace of a five-star sanctuary where every voice is heard.',
  },
  {
    id: 'leader-medical-dir',
    name: 'Dr. Venkatesh Iyer',
    title: 'Chief Medical Director',
    credentials: 'MD, DM (Cardiology), FACC',
    image: MEDIA.maleDoctorPortrait,
    tenure: 'Leading 18 Centres of Excellence',
    message:
      'Excellence is never accidental. It lives in transparent ethics, daily multidisciplinary rounds, honest second opinions, and measuring success by how peacefully a patient returns home.',
  },
  {
    id: 'leader-nursing',
    name: 'Ms. Shanthi Joseph',
    title: 'Director of Nursing & Quality',
    credentials: 'MSc Nursing, NABH Lead Assessor',
    image: MEDIA.doctorPortrait3,
    tenure: 'Overseeing 340+ Nursing Professionals',
    message:
      'Our nurses are the heartbeat of Sri Rajalaksmi Hospital. Quiet competence, gentle reassurance at midnight, and unwavering safety protocols shape every recovery story.',
  },
];

export const INSURANCE_PARTNERS = [
  { name: 'Star Health & Allied (Sample)', type: 'Health Insurer', cashless: true },
  { name: 'HDFC ERGO General Insurance', type: 'Health Insurer', cashless: true },
  { name: 'ICICI Lombard Health Care', type: 'Health Insurer', cashless: true },
  { name: 'Niva Bupa Health Insurance', type: 'Health Insurer', cashless: true },
  { name: 'Care Health Insurance', type: 'Health Insurer', cashless: true },
  { name: 'Bajaj Allianz General', type: 'Health Insurer', cashless: true },
  { name: 'New India Assurance', type: 'Public Sector', cashless: true },
  { name: 'United India Insurance', type: 'Public Sector', cashless: true },
  { name: 'National Insurance Co.', type: 'Public Sector', cashless: true },
  { name: 'Medi Assist TPA', type: 'TPA Network', cashless: true },
  { name: 'Paramount Health TPA', type: 'TPA Network', cashless: true },
  { name: 'Vidal Health TPA', type: 'TPA Network', cashless: true },
];
