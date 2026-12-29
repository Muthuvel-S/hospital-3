import { MEDIA } from './media';

export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  areaSqFt: string;
  rate: string;
  occupancy: string;
  image: string;
  description: string;
  amenities: string[];
  badge?: string;
}

export const ROOMS: RoomCategory[] = [
  {
    id: 'presidential-garden',
    name: 'Rajalaksmi Royal Garden Suite',
    subtitle: 'Private sanctuary with living salon & garden terrace',
    areaSqFt: '780 sq. ft.',
    rate: '₹24,000',
    occupancy: '1 Patient + 2 Companions',
    image: MEDIA.royalSuite,
    badge: 'Flagship Sanctuary',
    description:
      'Conceived as a tranquil residence rather than a hospital ward, the Royal Garden Suite pairs a private recovery bedroom with a sunlit family lounge, butler pantry, acoustic glazing, and discreet integrated clinical monitoring.',
    amenities: [
      'Private landscaped balcony overlooking central courtyard',
      'Separate living room with plush companion daybed',
      'Dedicated guest relationship concierge & chef-curated dining',
      'Motorised German recovery bed with organic cotton linens',
      'Concealed oxygen, nurse-call & ambient circadian lighting',
      'Spa-style ensuite bath with wheelchair-safe heated floor',
    ],
  },
  {
    id: 'executive-private',
    name: 'Emerald Executive Suite',
    subtitle: 'Warm timber interiors with serene park-facing windows',
    areaSqFt: '520 sq. ft.',
    rate: '₹14,500',
    occupancy: '1 Patient + 1–2 Companions',
    image: MEDIA.privateSuite,
    badge: 'Most Requested',
    description:
      'Generously proportioned with floor-to-ceiling greenery views, warm fluted walnut panelling, and a soothing family corner so loved ones can stay close without sacrificing rest.',
    amenities: [
      'Full garden-facing glass window with linen blackout drapes',
      'Convertible companion sofa bed & work desk',
      'Curated satvik & therapeutic South Indian meal menu',
      'Smart bedside tablet for nurse requests & room lighting',
      'High-speed Wi-Fi & 55″ quiet entertainment screen',
      'Mini refrigerator & herbal tea service',
    ],
  },
  {
    id: 'maternity-ldr',
    name: 'Lotus Maternity LDR Suite',
    subtitle: 'Warm birthing & family bonding suite wrapped in calm',
    areaSqFt: '580 sq. ft.',
    rate: '₹16,800',
    occupancy: 'Mother + Newborn + Partner',
    image: MEDIA.wellnessSuite,
    badge: 'Mother & Child',
    description:
      'Thoughtfully crafted for gentle arrival—transition seamlessly from labour and delivery to quiet skin-to-skin recovery in the very same softly lit, ivory-toned room.',
    amenities: [
      'All-in-one Labour, Delivery & Recovery suite',
      'Integrated radiant newborn warmer right beside mother',
      'Soft aromatherapy-friendly circadian lighting & sound calm',
      'Dedicated breastfeeding chair & partner sleep-in lounge',
      'Complimentary celebratory first-meal tray for parents',
      '24×7 nursery & lactation consultant proximity',
    ],
  },
  {
    id: 'deluxe-private',
    name: 'Ivory Deluxe Private Room',
    subtitle: 'Quiet single occupancy crafted for peaceful recovery',
    areaSqFt: '340 sq. ft.',
    rate: '₹8,500',
    occupancy: '1 Patient + 1 Companion',
    image: MEDIA.deluxeRoom,
    description:
      'Refined minimalism, spotless clinical ergonomics, warm ivory walls, and natural daylight create an unhurried, reassuring atmosphere for short-stay surgeries and medical recovery.',
    amenities: [
      'Acoustic single-patient privacy with sunlit window',
      'Ergonomic attendant recliner & wardrobe',
      'Individually controlled gentle air filtration (HEPA)',
      'Nutritious dietician-planned daily meals',
      'Ensuite barrier-free bathroom with emergency pull cord',
      'Direct intercom to dedicated floor nursing station',
    ],
  },
  {
    id: 'twin-comfort',
    name: 'Serene Twin-Sharing Room',
    subtitle: 'Thoughtful dignity, space, and acoustic privacy',
    areaSqFt: '420 sq. ft.',
    rate: '₹4,800',
    occupancy: '2 Patients (Privacy Partitioned)',
    image: MEDIA.hospitalRoomClean,
    description:
      'Designed so every patient enjoys natural window light, generous curtain separation, quiet flooring, and personal storage at an accessible tariff covered by most insurance plans.',
    amenities: [
      'Full-height acoustic antimicrobial privacy dividers',
      'Individual nurse-call, TV headphones & bedside safe',
      'Dedicated guest seating for each bed',
      'HEPA-filtered gentle ventilation & bright daylight',
      'Eligible across major cashless TPA insurance networks',
    ],
  },
];
