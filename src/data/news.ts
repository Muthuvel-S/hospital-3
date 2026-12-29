import { MEDIA } from './media';

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Campus Update' | 'Community Camp' | 'Medical Milestone' | 'Wellness Event';
  date: string;
  readTime: string;
  excerpt: string;
  body: string;
  image: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Inaugurating the Sky Garden Wing for Restorative Cardiac Recovery',
    category: 'Campus Update',
    date: '14 Dec 2026',
    readTime: '3 min read',
    excerpt:
      'Natural daylight, acoustic calm, and medicinal native flora come together on Level 5 to gently lower patient stress during inpatient recovery.',
    body: 'Designed in collaboration with biophilic healthcare architects, the new Sky Garden Wing adds 24 quiet private suites opening onto landscaped verandahs. Early patient comfort surveys highlight measurably calmer sleep quality and higher family satisfaction.',
    image: MEDIA.heroHospitalExterior,
  },
  {
    id: 'news-2',
    title: 'Monthly Rural Heart & Eye Screening Camp Serves 640 Families',
    category: 'Community Camp',
    date: '02 Dec 2026',
    readTime: '4 min read',
    excerpt:
      'Over twenty specialists, nurses, and pharmacist volunteers hosted complimentary ECGs, cataract checks, and maternal nutrition kits in Tiruvallur.',
    body: 'As part of our Rajalaksmi Seva outreach mandate, our mobile screening unit conducts free monthly camps across neighbouring taluks. Over 110 seniors received prescription spectacles and 18 cardiac follow-ups were scheduled at zero consultation fee.',
    image: MEDIA.communityCamp,
  },
  {
    id: 'news-3',
    title: 'Hospital Achieves 1,000th Robotic-Assisted Joint Renewal Milestone',
    category: 'Medical Milestone',
    date: '18 Nov 2026',
    readTime: '3 min read',
    excerpt:
      'Dr. Karthik Subramanian and the Orthopaedic team celebrate faster recovery times and muscle-sparing precision across South India.',
    body: 'Combining sub-millimetre 3D bone mapping with gentle post-operative hydrotherapy, the 1,000th procedure marks a proud chapter in restoring joyful independence for active seniors and working professionals alike.',
    image: MEDIA.operatingTheatre,
  },
  {
    id: 'news-4',
    title: 'Antenatal Calm: Gentle Birth & Newborn Bonding Morning Workshop',
    category: 'Wellness Event',
    date: '09 Nov 2026',
    readTime: '2 min read',
    excerpt:
      'Expectant couples are invited each second Saturday to tour our Lotus LDR suites, meet lactation guides, and practise breathing techniques.',
    body: 'Led by Dr. Meenakshi Sundaram and senior midwives, these intimate coffee mornings replace birth anxiety with warm confidence, answering every question about painless labour, partner support, and newborn soothing.',
    image: MEDIA.motherBabyCare,
  },
  {
    id: 'news-5',
    title: 'Introducing Ambient-Lit 3T Wide-Bore MRI for Claustrophobia-Free Scans',
    category: 'Campus Update',
    date: '25 Oct 2026',
    readTime: '3 min read',
    excerpt:
      'Soothing sky visuals, whisper-quiet acoustic damping, and extra spacious comfort redefine diagnostic imaging for seniors and children.',
    body: 'Our upgraded radiology suite reduces average scan times by 35% while immersing patients in soft warm light and calming nature audio — delivering razor-sharp images without the intimidating tunnel sensation.',
    image: MEDIA.mriDiagnostic,
  },
  {
    id: 'news-6',
    title: 'World Heart Day Walkathon & Free Lipid Screening Drive',
    category: 'Community Camp',
    date: '29 Sep 2026',
    readTime: '3 min read',
    excerpt:
      'More than 450 families joined our sunrise courtyard walk followed by nutrition talks and complimentary blood pressure & glucose checks.',
    body: 'Community members of all ages gathered beneath our banyan canopy for guided stretches, heart-smart South Indian breakfast tasting, and lively Q&As with our cardiologists.',
    image: MEDIA.cardiology,
  },
];
