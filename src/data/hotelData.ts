export interface RoomCategory {
  slug: string;
  name: string;
  category: 'Rooms' | 'Suites' | 'Villas';
  area: string;
  areaSqm: number;
  view: string;
  layoutType: string;
  tagline: string;
  description: string;
  extendedOverview: string;
  amenities: string[];
  highlights: string[];
  image: string;
  gallery: string[];
  imageFocus?: string;
  imageCaption: string;
}

export interface DiningVenue {
  slug: string;
  name: string;
  subtitle: string;
  cuisine: string;
  setting: string;
  timings: string | null;
  timingsNote: string;
  menuUrl: string;
  shortDescription: string;
  overview: string;
  experienceHighlights: string[];
  image: string;
  gallery: string[];
  imageFocus?: string;
  imageCaption: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Hotel Architecture'
    | 'Rooms'
    | 'Suites'
    | 'Villas'
    | 'Dining'
    | 'Spa & Wellness'
    | 'Swimming Pool'
    | 'Sports & Recreation'
    | 'Weddings & Events'
    | 'Surroundings';
  caption: string;
  image: string;
  imageFocus?: string;
  aspectClass: string;
  isIllustrative: boolean;
}

export interface AmenityItem {
  id: string;
  name: string;
  category:
    | 'Relaxation'
    | 'Fitness and Sports'
    | 'Family Experiences'
    | 'Guest Convenience'
    | 'Dining';
  description: string;
  note?: string;
  iconName: string;
  image?: string;
}

export interface LandmarkItem {
  name: string;
  category:
    | 'Culture and Heritage'
    | 'Shopping'
    | 'Food and Dining'
    | 'Entertainment'
    | 'Sports and Events'
    | 'Transit & Healthcare';
  description: string;
  approximateNote: string;
  mapsQuery: string;
}

export const IMAGES = {
  logoWhite: '/src/assets/official/logo-white.png',
  logoBlack: '/src/assets/official/logo-black.png',
  heroResort: '/src/assets/official/hero-resort.webp',
  exteriorView: '/src/assets/official/exterior-view.webp',
  poolView: '/src/assets/official/pool-view.webp',
  poolSide: '/src/assets/official/pool-side.webp',
  deluxeRoom: '/src/assets/official/deluxe-room.webp',
  deluxeRoom2: '/src/assets/official/deluxe-room-2.webp',
  deluxeBalcony: '/src/assets/official/deluxe-balcony.webp',
  premiumRoom: '/src/assets/official/premium-room.webp',
  premiumRoom2: '/src/assets/official/premium-room-2.webp',
  executiveSuite: '/src/assets/official/executive-suite.webp',
  executiveSuite2: '/src/assets/official/executive-suite-2.webp',
  juniorSuite: '/src/assets/official/junior-suite.webp',
  juniorSuite2: '/src/assets/official/junior-suite-2.webp',
  centrumSuite: '/src/assets/official/centrum-suite.webp',
  centrumSuite2: '/src/assets/official/centrum-suite-2.webp',
  centrumVilla: '/src/assets/official/centrum-villa.webp',
  centrumVilla2: '/src/assets/official/centrum-villa-2.webp',
  plumDining: '/src/assets/official/plum-dining.png',
  plumDining2: '/src/assets/official/plum-dining-2.webp',
  dumDining: '/src/assets/official/dum-dining.webp',
  dumDining2: '/src/assets/official/dum-dining-2.webp',
  pendulumBar: '/src/assets/official/pendulum-bar.webp',
  pendulumBar2: '/src/assets/official/pendulum-bar-2.webp',
  aurumPatisserie: '/src/assets/official/aurum-patisserie.webp',
  aurumSeating: '/src/assets/official/aurum-seating.webp',
  elysiumSpa: '/src/assets/official/elysium-spa.webp',
  spaDetail: '/src/assets/official/spa-detail.webp',
  fitnessStudio: '/src/assets/official/fitness-studio.webp',
  gymInterior: '/src/assets/official/gym-interior.webp',
  squashCourt: '/src/assets/official/squash-court.webp',
  billiards: '/src/assets/official/billiards.webp',
  tennisCourt: '/src/assets/official/tennis-court.jpg',
  weddingLawn: '/src/assets/official/wedding-lawn.webp',
  weddingGallery1: '/src/assets/official/wedding-gallery-1.webp',
  weddingGallery2: '/src/assets/official/wedding-gallery-2.webp',
  corporateBanquet: '/src/assets/official/corporate-banquet.webp',
  corporateGallery: '/src/assets/official/corporate-gallery.webp',
  aboutGallery1: '/src/assets/official/about-gallery-1.webp',
  aboutGallery2: '/src/assets/official/about-gallery-2.webp',
} as const;

export const HOTEL_INFO = {
  name: 'The Centrum',
  fullName: 'The Centrum, Lucknow',
  entityName: 'Anahita Hospitality LLP',
  officialWebsite: 'https://thecentrum.in/',
  bookingEngineUrl:
    'https://www.swiftbook.io/inst/#home?propertyId=202NT10yU48uZ9QE5MjI=&JDRN=Y',
  certification:
    'Five-star property certified by the Ministry of Tourism, Government of India, following HRACC recommendation.',
  totalInventory: '162 rooms, suites, and private villas',
  address: {
    line1: 'Anahita Hospitality LLP',
    line2: 'Pocket 7, Sector C, Sushant Golf City',
    cityStatePin: 'Lucknow – 226030, Uttar Pradesh, India',
    full: 'Anahita Hospitality LLP, Pocket 7, Sector C, Sushant Golf City, Lucknow – 226030, Uttar Pradesh, India',
    mapsUrl:
      'https://www.google.com/maps/dir//The+Centrum,+Pocket+7,+Sector+C,+Golf+City,+Lucknow,+Uttar+Pradesh+226030/@26.7831448,81.005986,17z/',
  },
  delhiSalesOffice: {
    title: 'Regional Delhi Sales Office',
    address:
      'Unit No. 571, Aggarwal Millennium Tower 2, Netaji Subhash Place, Wazirpur, Pitampura, Delhi – 110034',
    note: 'Corporate & regional sales inquiries only (separate from the Lucknow hotel property).',
  },
  contact: {
    generalPhone: '0522-6722222',
    generalTel: '+915226722222',
    reservationMobile: '+91 72228 52222',
    reservationMobileTel: '+917222852222',
    reservationEmail: 'reservations@thecentrum.in',
    banquetEmail: 'banquetsales@thecentrum.in',
  },
  social: {
    instagram: 'https://www.instagram.com/thecentrumlucknow/',
    facebook: 'https://www.facebook.com/thecentrumhotel/',
    linkedin: 'https://www.linkedin.com/company/the-centrum-club',
    youtube: 'https://www.youtube.com/@thecentrumlucknow',
  },
};

export const ROOMS: RoomCategory[] = [
  {
    slug: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Rooms',
    area: '26.3 m²',
    areaSqm: 26.3,
    view: 'Property & City Perspectives',
    layoutType: 'Single Integrated Room with Private Balcony',
    tagline: 'Refined contemporary proportions designed for a restorative stay.',
    description:
      'An elegant and spacious room featuring modern decor, designed for a refreshing stay.',
    extendedOverview:
      'Thoughtfully composed around calm neutral finishes, warm timber textures, and soft ambient illumination, the Deluxe Room offers 26.3 m² of balanced living comfort complete with a private sit-out balcony and dedicated workspace.',
    amenities: [
      'Private sit-out balcony',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Well-stocked minibar',
      'Complimentary Wi-Fi',
      'Ergonomic work desk',
      '24-hour in-room dining access',
    ],
    highlights: ['26.3 m² floor area', 'Private balcony', 'Contemporary decor'],
    image: IMAGES.deluxeRoom,
    gallery: [IMAGES.deluxeRoom, IMAGES.deluxeRoom2, IMAGES.deluxeBalcony],
    imageFocus: 'object-center',
    imageCaption: 'Deluxe Room at The Centrum, Lucknow.',
  },
  {
    slug: 'premium-room',
    name: 'Premium Room',
    category: 'Rooms',
    area: '26.3 m²',
    areaSqm: 26.3,
    view: 'Garden & Pool Views',
    layoutType: 'Pool & Garden-Facing Room with Balcony',
    tagline: 'A quiet dialogue between contemporary luxury and landscaped water views.',
    description:
      'A blend of luxury and comfort with serene garden and swimming pool views.',
    extendedOverview:
      'Extending 26.3 m², the Premium Room pairs refined interior craftsmanship with direct visual calm overlooking The Centrum’s manicured gardens and semi-Olympic swimming pool from an inviting private balcony.',
    amenities: [
      'Garden and pool views',
      'Private sit-out balcony',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Well-stocked minibar',
      'Complimentary Wi-Fi',
      'Dedicated seating corner',
    ],
    highlights: ['26.3 m² floor area', 'Garden & pool outlook', 'Private balcony'],
    image: IMAGES.premiumRoom,
    gallery: [IMAGES.premiumRoom, IMAGES.premiumRoom2, IMAGES.deluxeBalcony],
    imageFocus: 'object-center',
    imageCaption: 'Premium Room overlooking the gardens and pool at The Centrum, Lucknow.',
  },
  {
    slug: 'executive-suite',
    name: 'Executive Suite',
    category: 'Suites',
    area: '32.5 m²',
    areaSqm: 32.5,
    view: 'Landscaped Grounds',
    layoutType: 'Distinct Living & Sleeping Areas',
    tagline: 'Defined living and resting spaces tailored for extended business or leisure.',
    description:
      'An elegant suite with a distinct living space for guests seeking comfort during business or leisure stays.',
    extendedOverview:
      'Measuring 32.5 m², the Executive Suite introduces clear architectural separation between a welcoming lounge area—ideal for informal meetings or quiet reading—and a serene sleeping sanctuary.',
    amenities: [
      'Separate living and sleeping areas',
      'Lounge seating arrangement',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar',
      'Complimentary high-speed Wi-Fi',
      'Executive work station',
    ],
    highlights: ['32.5 m² floor area', 'Separate living area', 'Business & leisure ready'],
    image: IMAGES.executiveSuite,
    gallery: [IMAGES.executiveSuite, IMAGES.executiveSuite2],
    imageFocus: 'object-center',
    imageCaption: 'Executive Suite at The Centrum, Lucknow.',
  },
  {
    slug: 'junior-suite',
    name: 'Junior Suite',
    category: 'Suites',
    area: '32.5 m²',
    areaSqm: 32.5,
    view: 'Resort & Courtyard Outlook',
    layoutType: 'Expansive Junior Suite Configuration',
    tagline: 'Spacious architectural calm crafted for effortless hospitality.',
    description:
      'A thoughtfully proportioned 32.5 m² suite blending modern elegance with practical guest comforts.',
    extendedOverview:
      'Designed across 32.5 m², the Junior Suite expands upon the hotel’s core room language with generous spatial flow, warm lighting layers, and curated five-star in-room conveniences.',
    amenities: [
      'Generous suite floorplan (32.5 m²)',
      'Curated lounge seating',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar',
      'Complimentary Wi-Fi',
      '24-hour guest services',
    ],
    highlights: ['32.5 m² floor area', 'Refined lounge corner', 'Five-star amenities'],
    image: IMAGES.juniorSuite,
    gallery: [IMAGES.juniorSuite, IMAGES.juniorSuite2],
    imageFocus: 'object-center',
    imageCaption: 'Junior Suite at The Centrum, Lucknow.',
  },
  {
    slug: 'the-centrum-suite',
    name: 'The Centrum Suite',
    category: 'Suites',
    area: '46.5 m²',
    areaSqm: 46.5,
    view: 'Prime Resort Views',
    layoutType: 'Signature Living & Sleeping Suite',
    tagline: 'Signature five-star proportions with dedicated living and sleeping quarters.',
    description:
      'A premium accommodation experience with distinct living and sleeping areas.',
    extendedOverview:
      'Occupying 46.5 m², The Centrum Suite offers generous spatial clarity for guests seeking elevated privacy, featuring a dedicated entertaining and relaxation lounge alongside a tranquil bedroom suite.',
    amenities: [
      '46.5 m² signature layout',
      'Distinct living and sleeping areas',
      'Refined dining and lounge seating',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar',
      'Complimentary Wi-Fi',
    ],
    highlights: ['46.5 m² floor area', 'Distinct living & sleeping zones', 'Signature accommodation'],
    image: IMAGES.centrumSuite,
    gallery: [IMAGES.centrumSuite, IMAGES.centrumSuite2],
    imageFocus: 'object-center',
    imageCaption: 'The Centrum Suite interior at The Centrum, Lucknow.',
  },
  {
    slug: 'the-centrum-villas',
    name: 'The Centrum Villas',
    category: 'Villas',
    area: '67 m²',
    areaSqm: 67,
    view: 'Private Landscaped Surroundings',
    layoutType: 'Private Residence-Style Villa',
    tagline: 'The serenity of a private residence paired with five-star hotel service.',
    description:
      'A bespoke accommodation experience combining the comfort of a private residence with hotel services.',
    extendedOverview:
      'At 67 m², The Centrum Villas represent the property’s most private sanctuary—crafted for extended family stays, celebratory occasions, and guests desiring secluded garden-level tranquility with seamless access to every resort amenity.',
    amenities: [
      '67 m² private residence footprint',
      'Secluded resort garden setting',
      'Generous living and resting zones',
      'Full five-star hotel & room services',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar & Wi-Fi',
    ],
    highlights: ['67 m² floor area', 'Private residence feel', 'Full hotel services'],
    image: IMAGES.centrumVilla,
    gallery: [IMAGES.centrumVilla, IMAGES.centrumVilla2],
    imageFocus: 'object-center',
    imageCaption: 'The Centrum Villas at The Centrum, Lucknow.',
  },
];

export const DINING_VENUES: DiningVenue[] = [
  {
    slug: 'plum',
    name: 'Plum',
    subtitle: 'Multi-Cuisine Restaurant',
    cuisine: 'Contemporary Global & Indian Multi-Cuisine',
    setting: 'All-Day Dining Room',
    timings: null,
    timingsNote: 'Please contact the hotel dining desk for current service hours and seating.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Plum-menu.pdf',
    shortDescription:
      'An airy, contemporary multi-cuisine dining room celebrating global flavours and thoughtful seasonal preparation.',
    overview:
      'Plum serves as The Centrum’s bright, welcoming culinary hub, uniting regional Indian classics with international favourites in an architectural setting bathed in warm daylight and evening ambiance.',
    experienceHighlights: [
      'Diverse multi-cuisine repertoire tailored for business lunches and family dinners',
      'Attentive table service in a calm, contemporary dining room',
      'Curated breakfast, lunch, and dinner dining experiences',
    ],
    image: IMAGES.plumDining2,
    gallery: [IMAGES.plumDining2, IMAGES.plumDining],
    imageFocus: 'object-center',
    imageCaption: 'Plum Multi-Cuisine Restaurant at The Centrum, Lucknow.',
  },
  {
    slug: 'dum',
    name: 'Dum',
    subtitle: 'The Awadhi Restaurant',
    cuisine: 'Authentic Awadhi Heritage Cuisine',
    setting: 'Specialty Fine Dining',
    timings: '07:30 – 22:30',
    timingsNote: 'Official listed hours: 07:30–22:30.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Dum-Menu.pdf',
    shortDescription:
      'A tribute to Lucknow’s royal culinary heritage, celebrating slow-cooked Awadhi traditions in an elevated setting.',
    overview:
      'Rooted in the culinary artistry of Awadh, Dum honours Lucknow’s time-tested techniques of slow cooking, delicate spice blends, and gracious dastarkhwan hospitality within an intimate contemporary dining room.',
    experienceHighlights: [
      'Dedicated Awadhi culinary heritage focus in the heart of Lucknow',
      'Refined dining hospitality open 07:30 to 22:30',
      'Intimate architectural setting crafted for celebratory and cultural meals',
    ],
    image: IMAGES.dumDining,
    gallery: [IMAGES.dumDining, IMAGES.dumDining2],
    imageFocus: 'object-center',
    imageCaption: 'Dum – The Awadhi Restaurant at The Centrum, Lucknow.',
  },
  {
    slug: 'pendulum-bar',
    name: 'Pendulum Bar',
    subtitle: 'Rooftop Lounge & Bar',
    cuisine: 'Crafted Beverages & Evening Bar Plates',
    setting: 'Rooftop Skyline Lounge',
    timings: null,
    timingsNote: 'Contact the hotel concierge for evening seating and lounge timings.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Pendulum-MENU.pdf',
    shortDescription:
      'An elevated rooftop lounge and bar framing panoramic perspectives of Sushant Golf City as dusk settles.',
    overview:
      'Designed as an unhurried evening retreat, Pendulum Bar pairs panoramic city-view vantage points with relaxed lounge seating, artisanal pours, and sophisticated ambient music.',
    experienceHighlights: [
      'Panoramic rooftop vistas overlooking Lucknow’s expanding skyline',
      'Intimate lounge seating for post-work gatherings and evening conversations',
      'Curated spirits, cocktails, and zero-proof infusions',
    ],
    image: IMAGES.pendulumBar,
    gallery: [IMAGES.pendulumBar, IMAGES.pendulumBar2],
    imageFocus: 'object-center',
    imageCaption: 'Pendulum Bar rooftop lounge at The Centrum, Lucknow.',
  },
  {
    slug: 'aurum',
    name: 'Aurum',
    subtitle: 'The Patisserie',
    cuisine: 'Artisanal Bakery, Coffee & Confectionery',
    setting: 'Lobby Patisserie & Café',
    timings: null,
    timingsNote: 'Contact the property desk for daily bakery hours and bespoke cake enquiries.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Aurum-menu.pdf',
    shortDescription:
      'A refined patisserie and café offering freshly baked viennoiserie, celebratory confections, and single-origin coffee.',
    overview:
      'Aurum brings quiet European café craftsmanship to The Centrum lobby—an inviting pause for freshly roasted coffee, delicate plated pastries, and bespoke celebration hampers.',
    experienceHighlights: [
      'Daily selection of baked breads, tarts, and signature confections',
      'Quiet café setting suited to morning meetings or afternoon tea',
      'Bespoke celebration cakes available upon advance enquiry',
    ],
    image: IMAGES.aurumPatisserie,
    gallery: [IMAGES.aurumPatisserie, IMAGES.aurumSeating],
    imageFocus: 'object-center',
    imageCaption: 'Aurum – The Patisserie at The Centrum, Lucknow.',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'pool',
    name: 'Semi-Olympic Swimming Pool',
    category: 'Relaxation',
    description:
      'An expansive outdoor reflection pool flanked by loungers and manicured resort greenery for unhurried laps or poolside leisure.',
    iconName: 'Waves',
    image: IMAGES.poolView,
  },
  {
    id: 'spa',
    name: 'Elysium Wellness Centre & Spa',
    category: 'Relaxation',
    description:
      'The property’s dedicated wellness sanctuary offering serene spaces for therapies, rejuvenation, and tranquil rest.',
    iconName: 'Sparkles',
    image: IMAGES.elysiumSpa,
  },
  {
    id: 'yoga',
    name: 'Yoga & Mindfulness Pavilion',
    category: 'Relaxation',
    description:
      'Quiet spaces designed for restorative yoga practice, breathwork, and mindful morning movement.',
    iconName: 'Sun',
  },
  {
    id: 'fitness',
    name: 'Fitness Centre',
    category: 'Fitness and Sports',
    description:
      'Well-equipped modern fitness studio supporting cardiovascular training, strength conditioning, and daily wellness routines.',
    iconName: 'Dumbbell',
    image: IMAGES.gymInterior,
  },
  {
    id: 'squash',
    name: 'Squash Court',
    category: 'Fitness and Sports',
    description:
      'Dedicated indoor squash court for brisk recreational matches and active guest routines.',
    note: 'Subject to advance court scheduling at the recreation desk.',
    iconName: 'Activity',
    image: IMAGES.squashCourt,
  },
  {
    id: 'billiards',
    name: 'Billiards Lounge',
    category: 'Fitness and Sports',
    description:
      'Indoor recreation room featuring billiards tables for relaxed evening camaraderie.',
    iconName: 'CircleDot',
    image: IMAGES.billiards,
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    category: 'Fitness and Sports',
    description:
      'Indoor table tennis facility ideal for friendly family or group matches.',
    iconName: 'Trophy',
  },
  {
    id: 'tennis',
    name: 'Tennis Court',
    category: 'Fitness and Sports',
    description:
      'Outdoor tennis court for guests wishing to maintain their court practice during their stay.',
    note: 'Enquire with the concierge regarding court availability and timings.',
    iconName: 'Award',
    image: IMAGES.tennisCourt,
  },
  {
    id: 'kids-area',
    name: "Kids' Party & Recreation Area",
    category: 'Family Experiences',
    description:
      'Dedicated family-friendly zone suited for children’s gatherings and supervised leisure.',
    note: 'Please confirm operational availability during booking.',
    iconName: 'Heart',
  },
  {
    id: 'wifi',
    name: 'Complimentary High-Speed Wi-Fi',
    category: 'Guest Convenience',
    description:
      'Seamless wireless connectivity across guest rooms, suites, dining venues, and event spaces.',
    iconName: 'Wifi',
  },
  {
    id: 'reception',
    name: '24/7 Front Desk & Concierge',
    category: 'Guest Convenience',
    description:
      'Round-the-clock reception, luggage assistance, and personalized Lucknow travel support.',
    iconName: 'Clock',
  },
  {
    id: 'parking-ev',
    name: 'On-Site Parking & EV Charging',
    category: 'Guest Convenience',
    description:
      'Secure guest parking paired with electric vehicle charging infrastructure on property.',
    iconName: 'Zap',
  },
  {
    id: 'fine-dining',
    name: 'Four Signature Dining Venues',
    category: 'Dining',
    description:
      'Plum multi-cuisine restaurant, Dum Awadhi specialty dining, Pendulum Bar rooftop lounge, and Aurum Patisserie.',
    iconName: 'Utensils',
  },
];

export const LUCKNOW_LANDMARKS: LandmarkItem[] = [
  {
    name: 'Lulu Hypermarket & Mall',
    category: 'Shopping',
    description:
      'Major retail, dining, and family entertainment destination situated along Amar Shaheed Path near Sushant Golf City.',
    approximateNote: 'Short drive from the hotel (approximate; subject to local traffic).',
    mapsQuery: 'Lulu+Mall+Lucknow',
  },
  {
    name: 'Ekana Cricket Stadium',
    category: 'Sports and Events',
    description:
      'International-standard cricket and sports arena hosting major national and IPL matches in Lucknow.',
    approximateNote: 'Convenient proximity in Gomti Nagar Extension (approximate; subject to traffic).',
    mapsQuery: 'Bharat+Ratna+Shri+Atal+Bihari+Vajpayee+Ekana+Cricket+Stadium+Lucknow',
  },
  {
    name: 'Medanta Hospital',
    category: 'Transit & Healthcare',
    description:
      'Leading multi-specialty tertiary healthcare centre situated nearby along Amar Shaheed Path.',
    approximateNote: 'Close proximity within Sushant Golf City corridor (approximate; subject to traffic).',
    mapsQuery: 'Medanta+Hospital+Lucknow',
  },
  {
    name: 'Ambedkar Memorial Park',
    category: 'Culture and Heritage',
    description:
      'Monumental sandstone civic park and architectural landmark along the Gomti Riverfront in Gomti Nagar.',
    approximateNote: 'Accessible via Shaheed Path (travel duration approximate; subject to traffic).',
    mapsQuery: 'Ambedkar+Memorial+Park+Lucknow',
  },
  {
    name: 'Chaudhary Charan Singh International Airport',
    category: 'Transit & Healthcare',
    description:
      'Lucknow’s primary domestic and international air gateway with direct expressway connectivity via Shaheed Path.',
    approximateNote: 'Direct corridor access (travel time approximate and subject to traffic).',
    mapsQuery: 'Chaudhary+Charan+Singh+International+Airport+Lucknow',
  },
  {
    name: 'Awadh Bus Station',
    category: 'Transit & Healthcare',
    description:
      'Regional intercity bus terminus connecting Lucknow with destinations across Uttar Pradesh.',
    approximateNote: 'Accessible across city ring routes (approximate; subject to traffic).',
    mapsQuery: 'Awadh+Bus+Station+Lucknow',
  },
  {
    name: 'Charbagh Railway Station',
    category: 'Transit & Healthcare',
    description:
      'Iconic Indo-Saracenic railway hub serving major express and heritage rail routes across India.',
    approximateNote: 'Central Lucknow access (travel time approximate and subject to traffic).',
    mapsQuery: 'Lucknow+Charbagh+Railway+Station',
  },
  {
    name: 'Hazratganj & Old Lucknow Heritage',
    category: 'Culture and Heritage',
    description:
      'Discover Chikankari embroidery, Bara Imambara, Rumi Darwaza, and legendary Awadhi culinary quarters.',
    approximateNote: 'Ideal half-day cultural excursion (approximate; subject to traffic).',
    mapsQuery: 'Bara+Imambara+Lucknow',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'arch-1',
    title: 'The Centrum Exterior & Grounds',
    category: 'Hotel Architecture',
    caption: 'Contemporary architectural arrival at The Centrum, Sushant Golf City, Lucknow.',
    image: IMAGES.heroResort,
    imageFocus: 'object-center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    isIllustrative: false,
  },
  {
    id: 'arch-2',
    title: 'Resort Exterior Perspective',
    category: 'Hotel Architecture',
    caption: 'Landscaped perimeter and property facade at The Centrum.',
    image: IMAGES.exteriorView,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'room-1',
    title: 'Deluxe Room',
    category: 'Rooms',
    caption: 'Spacious 26.3 m² Deluxe Room with contemporary decor.',
    image: IMAGES.deluxeRoom,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'room-2',
    title: 'Premium Room',
    category: 'Rooms',
    caption: 'Garden and swimming pool facing Premium Room.',
    image: IMAGES.premiumRoom,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'suite-1',
    title: 'Executive Suite',
    category: 'Suites',
    caption: 'Dedicated living and sleeping quarters across 32.5 m².',
    image: IMAGES.executiveSuite,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'suite-2',
    title: 'The Centrum Suite',
    category: 'Suites',
    caption: 'Signature 46.5 m² suite with distinct living room.',
    image: IMAGES.centrumSuite,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'villa-1',
    title: 'The Centrum Villas',
    category: 'Villas',
    caption: 'Private 67 m² villa blending residential comfort with five-star hospitality.',
    image: IMAGES.centrumVilla,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-1',
    title: 'Dum – The Awadhi Restaurant',
    category: 'Dining',
    caption: 'Warm, intimate dining setting dedicated to Lucknow’s Awadhi cuisine.',
    image: IMAGES.dumDining,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-2',
    title: 'Plum Multi-Cuisine Restaurant',
    category: 'Dining',
    caption: 'Bright contemporary dining room for all-day global and Indian cuisine.',
    image: IMAGES.plumDining2,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-3',
    title: 'Pendulum Bar',
    category: 'Dining',
    caption: 'Rooftop lounge and bar overlooking the city skyline.',
    image: IMAGES.pendulumBar,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-4',
    title: 'Aurum – The Patisserie',
    category: 'Dining',
    caption: 'Artisanal bakery, coffee, and confectionery lounge.',
    image: IMAGES.aurumPatisserie,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'spa-1',
    title: 'Elysium Wellness Centre',
    category: 'Spa & Wellness',
    caption: 'Serene treatment sanctuary at Elysium Spa.',
    image: IMAGES.elysiumSpa,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'pool-1',
    title: 'Semi-Olympic Swimming Pool',
    category: 'Swimming Pool',
    caption: 'Expansive outdoor swimming pool surrounded by resort loungers.',
    image: IMAGES.poolView,
    imageFocus: 'object-center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    isIllustrative: false,
  },
  {
    id: 'sports-1',
    title: 'Indoor Squash Court',
    category: 'Sports & Recreation',
    caption: 'Dedicated squash court within the recreation wing.',
    image: IMAGES.squashCourt,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'sports-2',
    title: 'Outdoor Tennis Court',
    category: 'Sports & Recreation',
    caption: 'Outdoor tennis court set amidst Sushant Golf City greenery.',
    image: IMAGES.tennisCourt,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'event-1',
    title: 'The Forum Wedding Lawn',
    category: 'Weddings & Events',
    caption: 'Landscaped open-air lawn prepared for grand celebrations.',
    image: IMAGES.weddingLawn,
    imageFocus: 'object-center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    isIllustrative: false,
  },
  {
    id: 'event-2',
    title: 'Wedding & Banquet Celebrations',
    category: 'Weddings & Events',
    caption: 'Evening reception styling at The Centrum.',
    image: IMAGES.weddingGallery1,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'surround-1',
    title: 'Property Gardens & Courtyards',
    category: 'Surroundings',
    caption: 'Green landscaped grounds framing The Centrum in Sushant Golf City.',
    image: IMAGES.aboutGallery1,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Where is The Centrum located in Lucknow?',
    answer:
      'The Centrum is located at Pocket 7, Sector C, Sushant Golf City, Lucknow – 226030, Uttar Pradesh, offering convenient access via Amar Shaheed Path to Lucknow Airport, Ekana Stadium, Lulu Mall, and Medanta Hospital.',
  },
  {
    question: 'What accommodation categories are available?',
    answer:
      'The property comprises 162 accommodations across six distinct categories: Deluxe Room (26.3 m²), Premium Room (26.3 m²), Executive Suite (32.5 m²), Junior Suite (32.5 m²), The Centrum Suite (46.5 m²), and The Centrum Villas (67 m²).',
  },
  {
    question: 'How can I check live room rates and confirm a reservation?',
    answer:
      'Live room availability and rates can be checked via the official The Centrum booking engine, or by calling the Reservations Desk directly on +91 72228 52222 / 0522-6722222 or emailing reservations@thecentrum.in.',
  },
  {
    question: 'What dining venues are at The Centrum?',
    answer:
      'Guests can dine across four venues: Plum (Multi-Cuisine Restaurant), Dum (The Awadhi Restaurant, listed hours 07:30–22:30), Pendulum Bar (Rooftop Lounge & Bar), and Aurum (The Patisserie).',
  },
  {
    question: 'Does the hotel host weddings and corporate events?',
    answer:
      'Yes. The Centrum features landscaped celebration lawns, poolside venues, and refined banquet spaces for weddings, receptions, and corporate conferences. Enquiries can be directed to banquetsales@thecentrum.in or +91 72228 52222.',
  },
];
