import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'ta';

interface TranslationDict {
  nav: {
    home: string;
    about: string;
    ourStory: string;
    visionMission: string;
    management: string;
    care: string;
    departments: string;
    specialists: string;
    maternity: string;
    healthPackages: string;
    campus: string;
    virtualTour: string;
    rooms: string;
    gallery: string;
    patients: string;
    patientInfo: string;
    insurance: string;
    patientStories: string;
    newsEvents: string;
    careers: string;
    contact: string;
    bookAppointment: string;
    emergency: string;
    sampleNotice: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    sceneLabels: string[];
  };
  quickBooking: {
    badge: string;
    title: string;
    department: string;
    selectDepartment: string;
    doctor: string;
    anySpecialist: string;
    date: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    submit: string;
    demoNote: string;
    confirmedTitle: string;
    confirmedBody: string;
    bookAnother: string;
  };
  sections: {
    storyEyebrow: string;
    storyTitle: string;
    storyCta: string;
    managementEyebrow: string;
    managementTitle: string;
    managementCta: string;
    specialitiesEyebrow: string;
    specialitiesTitle: string;
    specialitiesSubtitle: string;
    viewAllDepts: string;
    doctorsEyebrow: string;
    doctorsTitle: string;
    doctorsSubtitle: string;
    viewAllDoctors: string;
    tourEyebrow: string;
    tourTitle: string;
    tourSubtitle: string;
    tourBadge: string;
    tourFullCta: string;
    roomsEyebrow: string;
    roomsTitle: string;
    roomsSubtitle: string;
    exploreRooms: string;
    maternityEyebrow: string;
    maternityTitle: string;
    maternitySubtitle: string;
    exploreMaternity: string;
    familyEyebrow: string;
    familyTitle: string;
    packagesEyebrow: string;
    packagesTitle: string;
    packagesSubtitle: string;
    comparePackages: string;
    storiesEyebrow: string;
    storiesTitle: string;
    insuranceEyebrow: string;
    insuranceTitle: string;
    insuranceSubtitle: string;
    exploreInsurance: string;
    galleryEyebrow: string;
    galleryTitle: string;
    viewGallery: string;
    communityEyebrow: string;
    communityTitle: string;
    communitySubtitle: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSearchPlaceholder: string;
    contactEyebrow: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  common: {
    readMore: string;
    viewDetails: string;
    bookVisit: string;
    learnMore: string;
    backToList: string;
    demoBanner: string;
    all: string;
    search: string;
    yearsExp: string;
    perPackage: string;
    perNight: string;
    close: string;
    callNow: string;
    whatsapp: string;
    emergency247: string;
    rightsReserved: string;
    sampleDataFooter: string;
  };
}

const translations: Record<Language, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      ourStory: 'Our Story',
      visionMission: 'Vision & Mission',
      management: 'Management',
      care: 'Clinical Care',
      departments: 'Departments',
      specialists: 'Specialists',
      maternity: 'Maternity Care',
      healthPackages: 'Health Packages',
      campus: 'Campus',
      virtualTour: '3D Virtual Tour',
      rooms: 'Rooms & Suites',
      gallery: 'Gallery',
      patients: 'Patient Guide',
      patientInfo: 'Patient Information',
      insurance: 'Insurance & TPA',
      patientStories: 'Patient Stories',
      newsEvents: 'News & Events',
      careers: 'Careers',
      contact: 'Contact',
      bookAppointment: 'Book Appointment',
      emergency: '24×7 Emergency',
      sampleNotice: 'Demo Website · Illustrative Data & Booking Simulation',
    },
    hero: {
      eyebrow: 'A Sanctuary of Multispeciality Healing · Est. 1998',
      headlineLine1: 'Healing with Heart.',
      headlineLine2: 'Caring for Life.',
      subtitle:
        'Where five-star hospitality, quiet garden serenity, and international clinical excellence come together for every generation of your family.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Explore 3D Hospital Tour',
      scrollCue: 'Discover our sanctuary',
      sceneLabels: [
        'Personalised Consultations',
        'Mother & Newborn Sanctuary',
        'Biophilic Healing Architecture',
        'Compassionate Nursing Care',
      ],
    },
    quickBooking: {
      badge: 'Quick Appointment',
      title: 'Reserve a calm consultation',
      department: 'Department',
      selectDepartment: 'Select speciality',
      doctor: 'Preferred Doctor',
      anySpecialist: 'First available specialist',
      date: 'Preferred Date',
      name: 'Patient Name',
      namePlaceholder: 'Full name',
      phone: 'Mobile Number',
      phonePlaceholder: '+91 98XXX XXXXX',
      submit: 'Request Slot',
      demoNote: 'Demo mode: Submissions stay in your browser and are not transmitted.',
      confirmedTitle: 'Demo Appointment Request Saved',
      confirmedBody:
        'Our concierge desk would normally call within 15 minutes to confirm your preferred consultation slot.',
      bookAnother: 'New Request',
    },
    sections: {
      storyEyebrow: 'Our Story & Philosophy',
      storyTitle: 'Medicine delivered with the quiet grace of a home.',
      storyCta: 'Read Our Story',
      managementEyebrow: 'Message from Leadership',
      managementTitle: 'Stewarded by physicians, shaped around dignity.',
      managementCta: 'Meet Our Leadership',
      specialitiesEyebrow: 'Centres of Excellence',
      specialitiesTitle: 'Signature Specialities',
      specialitiesSubtitle:
        'Multidisciplinary clinical teams united by evidence-based protocols, robotic-assisted precision, and unhurried bedside listening.',
      viewAllDepts: 'Explore All Departments',
      doctorsEyebrow: 'Our Physicians',
      doctorsTitle: 'Meet Our Specialists',
      doctorsSubtitle:
        'Distinguished senior consultants trained in India and abroad, devoted to clear answers and lifelong patient trust.',
      viewAllDoctors: 'View All Specialists',
      tourEyebrow: 'Signature 3D Experience',
      tourTitle: 'Walk through our healing campus.',
      tourSubtitle:
        'Rotate, zoom, and select architectural zones to explore how daylight, greenery, and clinical pathways harmonize across every floor.',
      tourBadge: 'Conceptual Illustrative Model',
      tourFullCta: 'Open Full Virtual Tour',
      roomsEyebrow: 'Suites & Recovery',
      roomsTitle: 'Restorative spaces crafted for deep recovery.',
      roomsSubtitle:
        'Natural limestone, warm timber, acoustic hush, and garden balconies conceal hospital-grade clinical infrastructure beside every bed.',
      exploreRooms: 'Compare Rooms & Suites',
      maternityEyebrow: 'Mother & Child Sanctuary',
      maternityTitle: 'Welcoming new life in tenderness and safety.',
      maternitySubtitle:
        'Private birthing suites, gentle LDR recovery, round-the-clock neonatology, and lactation guidance wrapped in serene comfort.',
      exploreMaternity: 'Explore Maternity Care',
      familyEyebrow: 'Lifelong Companionship',
      familyTitle: 'Family Health Programmes',
      packagesEyebrow: 'Preventive Wellness',
      packagesTitle: 'Health Checkup Packages',
      packagesSubtitle:
        'Thoughtfully paced diagnostic screenings hosted in a peaceful wellness lounge with same-day physician reviews.',
      comparePackages: 'Compare All Packages',
      storiesEyebrow: 'Voices of Gratitude',
      storiesTitle: 'Patient Stories',
      insuranceEyebrow: 'Seamless Support',
      insuranceTitle: 'Cashless Insurance & TPA Services',
      insuranceSubtitle:
        'Dedicated financial counsellors coordinate pre-authorizations and claims quietly so families can focus solely on recovery.',
      exploreInsurance: 'View Insurance Partners',
      galleryEyebrow: 'Spaces & Moments',
      galleryTitle: 'Infrastructure Gallery',
      viewGallery: 'Open Full Gallery',
      communityEyebrow: 'Beyond Our Walls',
      communityTitle: 'Community Healthcare Initiatives',
      communitySubtitle:
        'Monthly rural eye and cardiac screening camps, maternal nutrition drives, and free geriatric wellness mornings across neighbouring towns.',
      faqEyebrow: 'Helpful Guidance',
      faqTitle: 'Frequently Asked Questions',
      faqSearchPlaceholder: 'Search visiting hours, insurance, parking, reports…',
      contactEyebrow: 'Visit & Reach Us',
      contactTitle: 'Here whenever your family needs us.',
      contactSubtitle:
        'Nestled in a tranquil tree-lined enclave with dedicated emergency bays, valet arrival, and 24-hour concierge assistance.',
    },
    common: {
      readMore: 'Read more',
      viewDetails: 'View details',
      bookVisit: 'Book a visit',
      learnMore: 'Learn more',
      backToList: 'Back to overview',
      demoBanner: 'Interactive Demo Mode — Enquiries & bookings are simulated locally with sample data.',
      all: 'All',
      search: 'Search',
      yearsExp: 'yrs experience',
      perPackage: 'per person',
      perNight: 'per night (indicative)',
      close: 'Close',
      callNow: 'Call Desk',
      whatsapp: 'WhatsApp',
      emergency247: '24×7 Emergency',
      rightsReserved: 'All rights reserved.',
      sampleDataFooter: 'All names, schedules, packages, and contact details are illustrative sample data for showcase purposes.',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      ourStory: 'எங்கள் வரலாறு',
      visionMission: 'நோக்கம் & இலக்கு',
      management: 'நிர்வாகம்',
      care: 'மருத்துவ சேவைகள்',
      departments: 'துறைகள்',
      specialists: 'மருத்துவர்கள்',
      maternity: 'மகப்பேறு பராமரிப்பு',
      healthPackages: 'உடல்நலத் தொகுப்புகள்',
      campus: 'வளாகம்',
      virtualTour: '3D மெய்நிகர் சுற்றுலா',
      rooms: 'அறைகள் & சூட்கள்',
      gallery: 'புகைப்படத் தொகுப்பு',
      patients: 'நோயாளி வழிகாட்டி',
      patientInfo: 'நோயாளி தகவல்கள்',
      insurance: 'காப்பீடு & TPA',
      patientStories: 'நோயாளி அனுபவங்கள்',
      newsEvents: 'செய்திகள் & நிகழ்வுகள்',
      careers: 'வேலைவாய்ப்புகள்',
      contact: 'தொடர்புக்கு',
      bookAppointment: 'முன்பதிவு செய்க',
      emergency: '24×7 அவசர சிகிச்சை',
      sampleNotice: 'மாதிரி இணையதளம் · செயல்விளக்கத் தரவுகள் மட்டும்',
    },
    hero: {
      eyebrow: 'பல்நோக்கு மருத்துவச் சரணாலயம் · நிறுவப்பட்டது 1998',
      headlineLine1: 'அன்புடன் குணப்படுத்துவோம்.',
      headlineLine2: 'வாழ்வுடன் துணையிருப்போம்.',
      subtitle:
        'ஐந்து நட்சத்திர விருந்தோம்பல், அமைதியான தோட்டச் சூழல் மற்றும் உலகத்தர மருத்துவச் சிறப்பு உங்கள் குடும்பத்தின் அனைத்து தலைமுறைகளுக்கும்.',
      primaryCta: 'மருத்துவரை முன்பதிவு செய்க',
      secondaryCta: '3D மருத்துவமனை சுற்றுலா',
      scrollCue: 'எங்கள் வளாகத்தை அறிய',
      sceneLabels: [
        'தனிப்பட்ட மருத்துவ ஆலோசனை',
        'தாய் & சேய் பாதுகாப்பு மையம்',
        'இயற்கையுடன் இணைந்த கட்டிடக்கலை',
        'கனிவான செவிலியர் பராமரிப்பு',
      ],
    },
    quickBooking: {
      badge: 'விரைவு முன்பதிவு',
      title: 'அமைதியான ஆலோசனையை பதிவு செய்க',
      department: 'துறை',
      selectDepartment: 'துறையைத் தேர்ந்தெடுக்கவும்',
      doctor: 'விருப்பமான மருத்துவர்',
      anySpecialist: 'கிடைக்கும் முதல் நிபுணர்',
      date: 'தேதி',
      name: 'நோயாளியின் பெயர்',
      namePlaceholder: 'முழுப் பெயர்',
      phone: 'கைபேசி எண்',
      phonePlaceholder: '+91 98XXX XXXXX',
      submit: 'நேரம் பதிவு செய்க',
      demoNote: 'மாதிரி முறை: பதிவுகள் உங்கள் உலாவியில் மட்டுமே சேமிக்கப்படும்.',
      confirmedTitle: 'மாதிரி முன்பதிவு சேமிக்கப்பட்டது',
      confirmedBody:
        'வழக்கமாக எங்கள் வரவேற்பு மையம் 15 நிமிடங்களில் தொடர்புகொண்டு உங்கள் நேரத்தை உறுதிப்படுத்தும்.',
      bookAnother: 'புதிய பதிவு',
    },
    sections: {
      storyEyebrow: 'எங்கள் வரலாறு & தத்துவம்',
      storyTitle: 'வீட்டின் அமைதியுடன் கூடிய உயர்தர மருத்துவம்.',
      storyCta: 'எங்கள் வரலாற்றைப் படிக்க',
      managementEyebrow: 'நிர்வாகச் செய்தி',
      managementTitle: 'மருத்துவர்களால் வழிநடத்தப்படும் மரியாதையான சேவை.',
      managementCta: 'நிர்வாகக் குழுவை சந்திக்க',
      specialitiesEyebrow: 'சிறப்பு மையங்கள்',
      specialitiesTitle: 'முக்கிய மருத்துவத் துறைகள்',
      specialitiesSubtitle:
        'ஆதாரப்பூர்வமான சிகிச்சைகள், நவீன தொழில்நுட்பம் மற்றும் பொறுமையான அக்கறை கொண்ட பல்நோக்கு குழுக்கள்.',
      viewAllDepts: 'அனைத்து துறைகளையும் காண்க',
      doctorsEyebrow: 'எங்கள் மருத்துவர்கள்',
      doctorsTitle: 'சிறப்பு மருத்துவர்களை சந்திக்க',
      doctorsSubtitle:
        'உள்நாடு மற்றும் வெளிநாட்டில் பயிற்சி பெற்ற அனுபவமிக்க மருத்துவர்கள், தெளிவான ஆலோசனை மற்றும் நீடித்த நம்பிக்கையுடன்.',
      viewAllDoctors: 'அனைத்து மருத்துவர்கள்',
      tourEyebrow: 'சிறப்பு 3D அனுபவம்',
      tourTitle: 'எங்கள் வளாகத்தைச் சுற்றிப் பாருங்கள்.',
      tourSubtitle:
        'ஒவ்வொரு தளத்திலும் இயற்கை ஒளி, பசுமை மற்றும் சிகிச்சை வழிகள் எவ்வாறு அமைந்துள்ளன என்பதை 3D மாதிரியில் ஆராயுங்கள்.',
      tourBadge: 'கருத்தாக்க மாதிரி வடிவம்',
      tourFullCta: 'முழு மெய்நிகர் சுற்றுலா',
      roomsEyebrow: 'அறைகள் & ஓய்வு',
      roomsTitle: 'ஆழ்ந்த குணமடைய அமைதியான அறைகள்.',
      roomsSubtitle:
        'இயற்கைக் கல், வெதுவெதுப்பான மர அலங்காரம் மற்றும் தோட்டக் காட்சிகளுடன் நவீன மருத்துவ வசதிகள் இணைந்த அறைகள்.',
      exploreRooms: 'அறைகளை ஒப்பிடுக',
      maternityEyebrow: 'தாய் & சேய் சரணாலயம்',
      maternityTitle: 'பாதுகாப்பு மற்றும் அன்புடன் புதிய உயிரை வரவேற்போம்.',
      maternitySubtitle:
        'தனிப்பட்ட பிரசவ அறைகள், 24×7 பச்சிளம் குழந்தை பராமரிப்பு மற்றும் பாலூட்டும் ஆலோசனை வசதிகள்.',
      exploreMaternity: 'மகப்பேறு சேவைகள்',
      familyEyebrow: 'வாழ்நாள் துணை',
      familyTitle: 'குடும்ப நலத் திட்டங்கள்',
      packagesEyebrow: 'தடுப்பு ஆரோக்கியம்',
      packagesTitle: 'உடல்நலப் பரிசோதனை தொகுப்புகள்',
      packagesSubtitle:
        'அமைதியான சூழலில் ஒரே நாளில் முழுமையான பரிசோதனைகள் மற்றும் மருத்துவர் ஆலோசனை.',
      comparePackages: 'தொகுப்புகளை ஒப்பிடுக',
      storiesEyebrow: 'நன்றியுணர்வு வார்த்தைகள்',
      storiesTitle: 'நோயாளி அனுபவங்கள்',
      insuranceEyebrow: 'எளிய உதவி',
      insuranceTitle: 'பணமில்லா காப்பீடு & TPA சேவைகள்',
      insuranceSubtitle:
        'குடும்பத்தினர் குணமடைவதில் கவனம் செலுத்த, எங்கள் காப்பீட்டு ஆலோசகர்கள் அனைத்து நடைமுறைகளையும் எளிதாக்குவார்கள்.',
      exploreInsurance: 'காப்பீட்டு நிறுவனங்கள்',
      galleryEyebrow: 'இடங்கள் & தருணங்கள்',
      galleryTitle: 'உள்கட்டமைப்பு தொகுப்பு',
      viewGallery: 'முழு தொகுப்பைக் காண்க',
      communityEyebrow: 'சமூக அக்கறை',
      communityTitle: 'சமூக நல முன்னெடுப்புகள்',
      communitySubtitle:
        'கிராமப்புற கண் மற்றும் இதய பரிசோதனை முகாம்கள், தாய்மார் ஊட்டச்சத்து திட்டங்கள் மற்றும் முதியோர் நல முகாம்கள்.',
      faqEyebrow: 'பயனுள்ள தகவல்கள்',
      faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faqSearchPlaceholder: 'பார்வை நேரம், காப்பீடு, பார்க்கிங் என தேடுங்கள்…',
      contactEyebrow: 'முகவரி & தொடர்பு',
      contactTitle: 'உங்கள் குடும்பத்திற்கு எப்போதும் துணையாக.',
      contactSubtitle:
        'அமைதியான மரங்கள் சூழ்ந்த வளாகத்தில் 24 மணி நேர அவசர சிகிச்சை மற்றும் வரவேற்பு சேவைகள்.',
    },
    common: {
      readMore: 'மேலும் படிக்க',
      viewDetails: 'விவரங்களைப் பார்க்க',
      bookVisit: 'முன்பதிவு செய்க',
      learnMore: 'மேலும் அறிய',
      backToList: 'பட்டியலுக்குத் திரும்ப',
      demoBanner: 'செயல்விளக்க மாதிரி முறை — அனைத்து பதிவுகளும் மாதிரித் தரவுகளுடன் உள்ளூரில் மட்டுமே இயங்கும்.',
      all: 'அனைத்தும்',
      search: 'தேடுக',
      yearsExp: 'ஆண்டுகள் அனுபவம்',
      perPackage: 'ஒருவருக்கு',
      perNight: 'ஒரு இரவுக்கு (மாதிரி)',
      close: 'மூடுக',
      callNow: 'அழைக்க',
      whatsapp: 'வாட்ஸ்அப்',
      emergency247: '24×7 அவசரம்',
      rightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      sampleDataFooter: 'அனைத்து பெயர்கள், கட்டணங்கள் மற்றும் தொடர்பு விவரங்கள் செயல்விளக்க மாதிரித் தரவுகள் மட்டுமே.',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('srh-lang');
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('srh-lang', next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang: () => setLang(lang === 'en' ? 'ta' : 'en'),
        t: translations[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
