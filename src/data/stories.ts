import { MEDIA } from './media';

export interface PatientStory {
  id: string;
  patientName: string;
  ageOrRelation: string;
  city: string;
  department: string;
  doctorName: string;
  quote: string;
  fullStory: string;
  rating: number;
  image: string;
  year: string;
}

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-padma',
    patientName: 'Mrs. Padma Ramanathan',
    ageOrRelation: '68 yrs · Cardiac Recovery',
    city: 'Anna Nagar, Chennai',
    department: 'Heart & Vascular Institute',
    doctorName: 'Dr. Venkatesh Iyer',
    quote:
      'I walked in terrified of heart surgery, and walked out remembering the quiet garden view, the gentle morning tea, and a doctor who held my hand like a brother.',
    fullStory:
      'When Padma experienced breathless spells during her morning walk, her family feared the worst. Within hours of arriving at Sri Rajalaksmi Hospital, Dr. Venkatesh Iyer explained every scan beside her children in clear Tamil and English. After a minimally invasive valve procedure and ten peaceful days in an Emerald Executive Suite with guided physiotherapy, Padma is back watering her terrace jasmine every sunrise.',
    rating: 5,
    image: MEDIA.seniorCare,
    year: '2026',
  },
  {
    id: 'story-kavya',
    patientName: 'Kavya & Vikramaditya S.',
    ageOrRelation: 'New Parents · Lotus Maternity',
    city: 'Adyar, Chennai',
    department: 'Mother & Child Sanctuary',
    doctorName: 'Dr. Meenakshi Sundaram',
    quote:
      'Nothing about our daughter’s birth felt rushed or clinical. The warm light, soft silence, and Dr. Meenakshi’s reassurance made it the purest morning of our lives.',
    fullStory:
      'For their first baby, Kavya and Vikram longed for a natural birth supported by both modern safety and warmth. From antenatal yoga mornings to delivering in a sunlit Lotus LDR suite with instant skin-to-skin bonding and unhurried lactation visits, every nurse remembered baby Aaradhya’s name and celebrated quietly alongside their grandparents.',
    rating: 5,
    image: MEDIA.motherBabyCare,
    year: '2026',
  },
  {
    id: 'story-sundar',
    patientName: 'Mr. Sundararajan K.',
    ageOrRelation: '72 yrs · Robotic Knee Replacement',
    city: 'Coimbatore',
    department: 'Orthopaedics & Joint Renewal',
    doctorName: 'Dr. Karthik Subramanian',
    quote:
      'After five painful years of missing temple festivals, I took my first pain-free steps the very evening after robotic knee renewal.',
    fullStory:
      'Living with severe bilateral osteoarthritis, Sundararajan had postponed surgery out of fear of long bed rest. Dr. Karthik Subramanian’s muscle-sparing robotic approach and the hospital’s sunlit rehabilitation studio helped him walk unassisted in two weeks — and last month he completed a joyful family pilgrimage in Madurai.',
    rating: 5,
    image: MEDIA.familyCare,
    year: '2025',
  },
  {
    id: 'story-deepika',
    patientName: 'Deepika Narayanan',
    ageOrRelation: 'Mother of 6-year-old · Paediatrics',
    city: 'Kilpauk, Chennai',
    department: 'Paediatrics & Child Wellness',
    doctorName: 'Dr. Ananya Krishnan',
    quote:
      'My son actually asks when we can visit Dr. Ananya again. It never smells or feels like a frightening hospital — it feels like a calm family home.',
    fullStory:
      'When young Siddharth struggled with recurrent midnight wheezing, Deepika felt exhausted and anxious. Dr. Ananya crafted a gentle, practical asthma plan, spent forty unhurried minutes answering every question, and even checked in by phone two evenings later to hear how Siddharth slept.',
    rating: 5,
    image: MEDIA.pediatrics,
    year: '2026',
  },
  {
    id: 'story-mohan',
    patientName: 'Mr. Mohanraj T.',
    ageOrRelation: '54 yrs · Preventive Executive Check',
    city: 'Velachery, Chennai',
    department: 'Precision Diagnostics & Imaging',
    doctorName: 'Dr. Lakshmi Narayanan',
    quote:
      'An early morning wellness check quietly detected a silent coronary blockage before symptoms ever appeared. That calm four-hour visit truly saved my life.',
    fullStory:
      'Mohanraj booked the Emerald Executive Master Package as a birthday gift from his wife. Hosted in the garden diagnostic lounge, his stress ECG flagged subtle changes that prompted an immediate cardiac review. Timely stenting gave him renewed energy and a joyful new habit of morning cycling.',
    rating: 5,
    image: MEDIA.heroDoctorElderly,
    year: '2025',
  },
];
