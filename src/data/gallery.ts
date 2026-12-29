import { MEDIA } from './media';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Suites' | 'Clinical Care' | 'Maternity' | 'Campus Gardens' | 'Community';
  caption: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Courtyard Arrival',
    category: 'Architecture',
    caption: 'Daylight-filled glass architecture framed by mature shade trees and calm water reflection.',
    image: MEDIA.heroHospitalExterior,
  },
  {
    id: 'gal-2',
    title: 'Grand Travertine Atrium',
    category: 'Architecture',
    caption: 'Double-height reception sanctuary crafted to soothe families the moment they step indoors.',
    image: MEDIA.receptionAtrium,
  },
  {
    id: 'gal-3',
    title: 'Rajalaksmi Royal Garden Suite',
    category: 'Suites',
    caption: 'Residential warmth with organic linens, living salon, and discreet integrated clinical safety.',
    image: MEDIA.royalSuite,
  },
  {
    id: 'gal-4',
    title: 'Emerald Executive Suite',
    category: 'Suites',
    caption: 'Warm walnut finishes and lush window views tailored for quiet, dignified recovery.',
    image: MEDIA.privateSuite,
  },
  {
    id: 'gal-5',
    title: 'Modular Hybrid Operation Theatre',
    category: 'Clinical Care',
    caption: 'ISO Class 5 laminar airflow surgical suite supporting cardiac, neuro, and robotic care.',
    image: MEDIA.operatingTheatre,
  },
  {
    id: 'gal-6',
    title: '3T Ambient MRI Sanctuary',
    category: 'Clinical Care',
    caption: 'Wide-bore whisper-quiet diagnostic imaging designed for stress-free patient clarity.',
    image: MEDIA.mriDiagnostic,
  },
  {
    id: 'gal-7',
    title: 'Lotus Mother & Newborn Care',
    category: 'Maternity',
    caption: 'Unhurried skin-to-skin bonding supported round-the-clock by midwives and neonatologists.',
    image: MEDIA.motherBabyCare,
  },
  {
    id: 'gal-8',
    title: 'Healing Courtyard Gardens',
    category: 'Campus Gardens',
    caption: 'Lush tropical native flora providing peaceful views from suites and waiting balconies.',
    image: MEDIA.gardenCourtyard,
  },
  {
    id: 'gal-9',
    title: 'Smart Critical Care ICU',
    category: 'Clinical Care',
    caption: 'Circadian-lit glass isolation bays with dedicated 1:1 nursing and rapid intensivist response.',
    image: MEDIA.icuWard,
  },
  {
    id: 'gal-10',
    title: '24-Hour Automated Core Lab',
    category: 'Clinical Care',
    caption: 'Precision pathology and molecular diagnostics delivering same-day digital clarity.',
    image: MEDIA.laboratory,
  },
  {
    id: 'gal-11',
    title: 'Rural Wellness & Screening Outreach',
    category: 'Community',
    caption: 'Monthly mobile clinics bringing compassionate preventive care to neighbouring communities.',
    image: MEDIA.communityCamp,
  },
  {
    id: 'gal-12',
    title: 'Ivory Deluxe Recovery Room',
    category: 'Suites',
    caption: 'Thoughtfully lit single-occupancy rooms balancing hotel comfort and hospital precision.',
    image: MEDIA.deluxeRoom,
  },
];
