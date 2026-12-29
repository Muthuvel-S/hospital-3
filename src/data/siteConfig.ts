/**
 * Centralized, configurable hospital profile & contact information.
 * NOTE: All phone numbers, emails, addresses, and doctor profiles are
 * illustrative sample data created for demonstration purposes.
 */
export const SITE_CONFIG = {
  brandName: 'SRI RAJALAKSMI HOSPITAL',
  shortName: 'Sri Rajalaksmi',
  brandNameTa: 'ஸ்ரீ ராஜலட்சுமி மருத்துவமனை',
  tagline: 'Healing with Heart. Caring for Life.',
  taglineTa: 'அன்புடன் குணப்படுத்துவோம். வாழ்வுடன் துணையிருப்போம்.',
  foundedYear: 1998,
  isDemoData: true,
  contact: {
    phoneDisplay: '+91 44 2000 4800',
    phoneHref: 'tel:+914420004800',
    emergencyDisplay: '+91 44 2000 9108',
    emergencyHref: 'tel:+914420009108',
    whatsappNumber: '914420004800',
    whatsappMessage: 'Hello Sri Rajalaksmi Hospital, I would like to enquire about an appointment.',
    email: 'care@srirajalaksmihospital.example',
    appointmentsEmail: 'appointments@srirajalaksmihospital.example',
    addressLine1: 'No. 48, Emerald Courtyard Avenue',
    addressLine2: 'Anna Nagar West, Chennai, Tamil Nadu 600040',
    addressTa: 'எண். 48, எமரால்டு கோர்ட்யார்ட் அவென்யூ, அண்ணா நகர் மேற்கு, சென்னை 600040',
    hours: 'OPD: Mon–Sat, 8:00 AM – 8:00 PM · Emergency & Trauma: 24×7',
    hoursTa: 'புறநோயாளி பிரிவு: திங்கள்–சனி, காலை 8:00 – இரவு 8:00 · அவசர சிகிச்சை: 24×7',
    mapEmbedNote: 'Illustrative campus coordinates · 13.0850° N, 80.2101° E',
  },
  stats: [
    { value: 28, suffix: '+', labelEn: 'Years of Trusted Healing', labelTa: 'ஆண்டுகள் நம்பிக்கை சேவை' },
    { value: 420, suffix: '', labelEn: 'Luxury Healing Suites & Beds', labelTa: 'சிகிச்சை படுக்கைகள் & அறைகள்' },
    { value: 95, suffix: '+', labelEn: 'Senior Specialist Physicians', labelTa: 'மூத்த சிறப்பு மருத்துவர்கள்' },
    { value: 18, suffix: '', labelEn: 'Centres of Excellence', labelTa: 'சிறப்பு மருத்துவ மையங்கள்' },
  ],
  accreditations: [
    { code: 'NABH', label: 'Illustrative Accreditation Standard' },
    { code: 'NABL', label: 'Diagnostic Quality Benchmark' },
    { code: 'JCI', label: 'Global Patient Safety Aligned' },
    { code: 'GREEN', label: 'Biophilic Healing Campus' },
  ],
  social: [
    { name: 'Instagram', href: '#demo-instagram' },
    { name: 'LinkedIn', href: '#demo-linkedin' },
    { name: 'YouTube', href: '#demo-youtube' },
    { name: 'Facebook', href: '#demo-facebook' },
  ],
};
