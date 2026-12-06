export interface RoomCategory {
  slug: string;
  name: string;
  category: 'Rooms' | 'Suites' | 'Villas';
  area: string;
  areaSqm: number;
  occupancy: string;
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
  timings: string;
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
  hours?: string;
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
  approxTime: string;
  description: string;
  approximateNote: string;
  mapsQuery: string;
}

export interface GuestTestimonial {
  quote: string;
  author: string;
  occasion: string;
}

export interface VenueCapacitySpec {
  name: string;
  category: 'Outdoor Lawn' | 'Indoor Ballroom' | 'Multipurpose & Business';
  dimensions: string;
  areaSqFt: string;
  preFunctionSqFt: string;
  heightFt: string;
  socialPax: string;
  theatrePax: string;
  uShapePax: string;
  clusterPax: string;
  receptionPax: string;
  note: string;
}

export interface ArchivedItem {
  title: string;
  category: string;
  summary: string;
  status: 'Expired (Archived)';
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
  yogaSanctuary: '/src/assets/official/yoga-sanctuary.webp',
  squashCourt: '/src/assets/official/squash-court.webp',
  basketballCourt: '/src/assets/official/basketball-court.webp',
  billiards: '/src/assets/official/billiards.webp',
  tableTennis: '/src/assets/official/table-tennis.webp',
  tennisCourt: '/src/assets/official/tennis-court.jpg',
  weddingLawn: '/src/assets/official/wedding-lawn.webp',
  weddingGallery1: '/src/assets/official/wedding-gallery-1.webp',
  weddingGallery2: '/src/assets/official/wedding-gallery-2.webp',
  corporateBanquet: '/src/assets/official/corporate-banquet.webp',
  corporateGallery: '/src/assets/official/corporate-gallery.webp',
  fulcrumHall: '/src/assets/official/fulcrum-hall.webp',
  quantumBoardroom: '/src/assets/official/quantum-boardroom.webp',
  venueCapacityChart: '/src/assets/official/venue-capacity-chart.png',
  aboutGallery1: '/src/assets/official/about-gallery-1.webp',
  aboutGallery2: '/src/assets/official/about-gallery-2.webp',
  sarveshGoel: '/src/assets/official/mr-sarvesh-goel.webp',
  bhagwatiPant: '/src/assets/official/mr-bhagwati-pant.webp',
  nityaNandGoel: '/src/assets/official/mr-nitya-nand-goel.webp',
  rajeshKumarGoel: '/src/assets/official/mr-rajesh-kumar-goel.webp',
  raviShankarGoel: '/src/assets/official/mr-ravi-shankar-goel.webp',
  manojKumarGoel: '/src/assets/official/mr-manoj-kumar-goel.webp',
} as const;

export const HOTEL_INFO = {
  name: 'The Centrum',
  fullName: 'The Centrum, Lucknow',
  entityName: 'Anahita Hospitality LLP',
  officialWebsite: 'https://thecentrum.in/',
  bookingEngineUrl:
    'https://www.swiftbook.io/inst/#home?propertyId=202NT10yU48uZ9QE5MjI=&JDRN=Y',
  coffeeTableBookUrl:
    'https://thecentrum.in/wp-content/uploads/2024/05/The-Centrum-CTB-FInal-Book.pdf',
  careersUrl: 'https://thecentrum.in/careers/',
  virtualTourUrl: 'https://thecentrum.in/virtual/',
  experiencesUrl: 'https://thecentrum.in/experiences-at-the-centrum/',
  certification:
    'Five-star property certified by the Ministry of Tourism, Government of India, following HRACC recommendation.',
  propertyFootprint: '6 acres of serene landscaped grounds',
  totalInventory: '162 rooms, suites, and private villas',
  villaAndSuiteNote:
    'Features a residential community cluster of 30 handcrafted suites and 10 private villas positioned along a wide landscaped pathway alongside contemporary rooms.',
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
  directBookingBenefits: [
    {
      title: 'Best Price',
      description: 'Book direct via The Centrum booking engine for the lowest available rates.',
    },
    {
      title: 'Exclusive Offers',
      description: 'Access direct-only seasonal packages and value privileges.',
    },
    {
      title: 'No Hidden Fees',
      description: 'Transparent room and tax breakdowns with zero third-party booking markups.',
    },
  ],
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
    hashtag: '#thecentrumexperience',
    handle: '@thecentrumlucknow',
  },
};

export const ROOMS: RoomCategory[] = [
  {
    slug: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'Rooms',
    area: '26.3 m²',
    areaSqm: 26.3,
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Property & City Perspectives',
    layoutType: 'Single Integrated Room with Private Balcony',
    tagline: 'Refined contemporary proportions designed for a restorative stay.',
    description:
      'An elegant and spacious room featuring modern decor, plush bedding, and calm ambient lighting for a refreshing stay.',
    extendedOverview:
      'Thoughtfully composed around calm neutral finishes, warm timber textures, and soft illumination, the Deluxe Room offers 26.3 m² of balanced living comfort with exclusive access to Elysium Wellness Centre, the semi-Olympic pool, and signature restaurants.',
    amenities: [
      'Private sit-out balcony',
      'Plush bedding & calm lighting',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Well-stocked minibar',
      'Complimentary high-speed Wi-Fi',
      'Ergonomic work desk & 24/7 dining',
    ],
    highlights: ['26.3 m² floor area', 'Private balcony', '2 Adults occupancy'],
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
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Garden & Pool Views',
    layoutType: 'Pool & Garden-Facing Room with Private Balcony',
    tagline: 'A quiet dialogue between contemporary luxury and landscaped water views.',
    description:
      'A blend of luxury and comfort with serene garden and swimming pool views from a private balcony.',
    extendedOverview:
      'Extending 26.3 m², the Premium Room pairs refined interior craftsmanship with direct visual calm overlooking The Centrum’s manicured gardens and semi-Olympic swimming pool, paired with full access to Elysium Spa and fitness facilities.',
    amenities: [
      'Garden and swimming pool views',
      'Private balcony oasis',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Well-stocked minibar',
      'Complimentary high-speed Wi-Fi',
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
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Landscaped Grounds',
    layoutType: 'Distinct Living & Sleeping Areas',
    tagline: 'Defined living and resting spaces tailored for extended business or leisure.',
    description:
      'An elegant suite with a distinct living space for guests seeking sophistication and efficiency during business or leisure stays.',
    extendedOverview:
      'Measuring 32.5 m², the Executive Suite introduces clear architectural separation between a welcoming lounge area—ideal for informal meetings or quiet reading—and a serene sleeping sanctuary close to the spa and fitness studio.',
    amenities: [
      'Separate living and sleeping areas',
      'Executive lounge seating',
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
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Resort & Courtyard Outlook',
    layoutType: 'Expansive Junior Suite Configuration',
    tagline: 'Spacious architectural calm crafted for effortless hospitality.',
    description:
      'A cozy retreat of 32.5 m² blending modern elegance, plush bedding, and practical five-star guest comforts.',
    extendedOverview:
      'Designed across 32.5 m², the Junior Suite expands upon the hotel’s core room language with generous spatial flow, soothing lighting layers, and direct access to Elysium Wellness Centre, recreational courts, and all-day dining.',
    amenities: [
      'Generous 32.5 m² suite floorplan',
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
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Hotel Gardens & Grounds',
    layoutType: 'Signature Living & Sleeping Suite',
    tagline: 'Signature five-star proportions with dedicated living and entertaining quarters.',
    description:
      'The pinnacle of suite luxury spanning 46.5 m² with hotel garden perspectives and distinct living and sleeping zones.',
    extendedOverview:
      'Occupying 46.5 m², The Centrum Suite offers generous spatial clarity for entertaining and relaxation, complete with priority restaurant reservation assistance, personalized spa coordination at Elysium, and lush garden views.',
    amenities: [
      '46.5 m² signature layout',
      'Distinct living and sleeping areas',
      'Garden-facing perspectives',
      'Priority restaurant & spa coordination',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar & high-speed Wi-Fi',
    ],
    highlights: ['46.5 m² floor area', 'Distinct living & sleeping zones', 'Garden views'],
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
    occupancy: '2 Adults · 0 Children (Max 1 extra bed on request)',
    view: 'Private Landscaped Gardens',
    layoutType: 'Secluded Residence-Style Villa',
    tagline: 'The serenity of a private garden residence paired with five-star hotel service.',
    description:
      'A bespoke 67 m² secluded haven framed by private gardens, customized in-villa dining, and five-star hotel services.',
    extendedOverview:
      'Part of The Centrum’s intimate 10-villa garden enclave, each 67 m² handcrafted wooden residence features bespoke furnishings, expansive living areas, private dining availability, and in-villa spa coordination upon request.',
    amenities: [
      '67 m² private residence footprint',
      'Surrounded by private gardens',
      'Bespoke furnishings & hand-carved details',
      'In-villa private dining & spa arrangements',
      'Flat-screen television',
      'In-room electronic safe',
      'Iron and ironing board',
      'Minibar & high-speed Wi-Fi',
    ],
    highlights: ['67 m² floor area', 'Private garden enclave', 'Custom villa services'],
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
    setting: 'All-Day Dining Room with Live Kitchen & Buffet',
    timings: '07:00 hrs – 23:00 hrs',
    timingsNote: 'Open daily: 07:00 hrs – 23:00 hrs · Includes live kitchen & buffet section.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Plum-menu.pdf',
    shortDescription:
      'An airy multi-cuisine fine dining restaurant uniting global flavours, an interactive live kitchen, and a curated buffet.',
    overview:
      'Plum serves as The Centrum’s signature multi-cuisine culinary destination, blending traditional sensibilities with contemporary gastronomy. Featuring both an interactive live kitchen and an abundant buffet section alongside à la carte signatures, Plum welcomes guests from early breakfast through late dinner.',
    experienceHighlights: [
      'Open daily 07:00 hrs – 23:00 hrs for breakfast, lunch, and dinner',
      'Interactive live kitchen paired with a curated global & Indian buffet section',
      'Locally sourced seasonal ingredients crafted by our culinary team',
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
    setting: 'Specialty Royal Fine Dining',
    timings: '07:30 PM – 10:30 PM',
    timingsNote: 'Listed hours: 07:30 PM – 10:30 PM daily (reservations recommended).',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Dum-Menu.pdf',
    shortDescription:
      'A tribute to Lucknow’s royal Nawabi culinary heritage, celebrating slow-cooked Dum Pukht traditions in an intimate setting.',
    overview:
      'Rooted in the culinary artistry of Awadh, Dum honours Lucknow’s time-tested techniques of slow cooking, delicate spice blends, succulent kebabs, rich kormas, biryanis, and artisanal breads within an intimate dining room evoking royal Nawabi grace.',
    experienceHighlights: [
      'Dedicated Awadhi culinary heritage prepared with age-old slow-cooking techniques',
      'Signature kebabs, slow-simmered nihari, kormas, and aromatic biryanis',
      'Open nightly 07:30 PM – 10:30 PM in an intimate specialty dining room',
    ],
    image: IMAGES.dumDining,
    gallery: [IMAGES.dumDining, IMAGES.dumDining2],
    imageFocus: 'object-center',
    imageCaption: 'Dum – The Awadhi Restaurant at The Centrum, Lucknow.',
  },
  {
    slug: 'pendulum-bar',
    name: 'Pendulum Bar',
    subtitle: 'Open Rooftop Lounge & Bar',
    cuisine: 'Crafted Cocktails, Spirits & Bar Plates',
    setting: 'Panoramic Rooftop Skyline Lounge',
    timings: '12:00 PM – 11:45 PM',
    timingsNote: 'Open daily: 12:00 PM – 11:45 PM · Panoramic rooftop views over Lucknow.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Pendulum-MENU.pdf',
    shortDescription:
      'An open rooftop lounge and bar framing panoramic perspectives of Sushant Golf City and Lucknow’s evening skyline.',
    overview:
      'Designed as an elevated twilight retreat, Pendulum Bar pairs breathtaking skyline vistas with comfortable lounge seating, mixologist-crafted cocktails, fine wines, zero-proof mocktails, and gourmet appetisers blending local nuances with international standards.',
    experienceHighlights: [
      'Open daily 12:00 PM – 11:45 PM overlooking Lucknow’s skyline',
      'Handcrafted cocktails, fine wines, premium spirits, and curated snacks',
      'Glow-lit evening rooftop ambiance ideal for sundowners and social evenings',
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
    timings: '09:00 AM – 09:00 PM',
    timingsNote: 'Open daily: 09:00 AM – 09:00 PM · Freshly baked delicacies & coffees.',
    menuUrl: 'https://thecentrum.in/wp-content/uploads/2026/07/Aurum-menu.pdf',
    shortDescription:
      'A warm bakery and coffee sanctuary serving freshly baked artisan delicacies, cookies, cakes, and brewed coffee.',
    overview:
      'Aurum brings delicate bakery craftsmanship to The Centrum lobby—an inviting haven for freshly baked pastries, cookies, celebratory confections, and aromatic coffees, suited to morning catch-ups or quiet afternoon breaks.',
    experienceHighlights: [
      'Open daily 09:00 AM – 09:00 PM for café seating and takeaway confections',
      'Freshly baked viennoiserie, cookies, artisan desserts, and single-origin brews',
      'Bespoke celebration cakes crafted upon advance enquiry',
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
    name: 'Semi-Olympic Swimming Pool & Kids’ Pool',
    category: 'Relaxation',
    description:
      'An expansive outdoor semi-Olympic pool surrounded by landscaped greens and sun loungers, complemented by a dedicated small kids’ pool for younger guests.',
    hours: 'Prior booking / scheduled hours (age 16+ or accompanied under 15)',
    iconName: 'Waves',
    image: IMAGES.poolView,
  },
  {
    id: 'spa',
    name: 'Elysium Wellness Centre & Spa',
    category: 'Relaxation',
    description:
      'The property’s exclusive holistic sanctuary blending traditional therapy techniques, rejuvenating facials, therapeutic massages, and natural products.',
    hours: 'Monday – Sunday · 07:00 AM – 07:00 PM',
    note: 'Treatments available on prior appointment.',
    iconName: 'Sparkles',
    image: IMAGES.elysiumSpa,
  },
  {
    id: 'salon',
    name: 'Elysium Beauty Salon & Grooming',
    category: 'Relaxation',
    description:
      'Full-service personal care and grooming sanctuary offering hair styling, manicures, and bespoke beauty treatments within Elysium.',
    hours: 'Monday – Sunday · 07:00 AM – 07:00 PM',
    iconName: 'Sparkles',
    image: IMAGES.spaDetail,
  },
  {
    id: 'yoga',
    name: 'Yoga & Meditation Sanctuary',
    category: 'Relaxation',
    description:
      'Dedicated tranquil spaces guided by seasoned instructors to align breathwork, restorative yoga postures, and mental clarity.',
    hours: 'Monday – Sunday · 07:00 AM – 07:00 PM',
    iconName: 'Sun',
    image: IMAGES.yogaSanctuary,
  },
  {
    id: 'fitness',
    name: 'State-of-the-Art Fitness Centre',
    category: 'Fitness and Sports',
    description:
      'Outfitted with modern cardiovascular machines and comprehensive strength-training equipment in a spacious, sunlit studio.',
    hours: 'Monday – Sunday · 07:00 AM – 07:00 PM',
    iconName: 'Dumbbell',
    image: IMAGES.gymInterior,
  },
  {
    id: 'squash',
    name: 'Professional Squash Court',
    category: 'Fitness and Sports',
    description:
      'Indoor squash court finished with championship-grade flooring and lighting for focused singles rallies and agility training.',
    hours: 'Prior Booking Needed',
    iconName: 'Activity',
    image: IMAGES.squashCourt,
  },
  {
    id: 'basketball',
    name: 'Half-Size Outdoor Basketball Court',
    category: 'Fitness and Sports',
    description:
      'Open-air basketball court set amidst lush Lucknow landscaping with professional-grade flooring and hoops for shootarounds or friendly games.',
    hours: 'Prior Booking Needed',
    iconName: 'Trophy',
    image: IMAGES.basketballCourt,
  },
  {
    id: 'tennis',
    name: 'Outdoor Tennis Court',
    category: 'Fitness and Sports',
    description:
      'Dedicated outdoor tennis court nestled within the resort perimeter for competitive sets and morning practice.',
    hours: 'Prior Booking Needed',
    iconName: 'Award',
    image: IMAGES.tennisCourt,
  },
  {
    id: 'billiards',
    name: 'Billiards Lounge',
    category: 'Fitness and Sports',
    description:
      'Quiet indoor lounge appointed with quality billiards tables and cues for unhurried evening games.',
    hours: 'Prior Booking Needed',
    iconName: 'CircleDot',
    image: IMAGES.billiards,
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis Arena',
    category: 'Fitness and Sports',
    description:
      'High-energy indoor table tennis facility with competition-grade tables; trainer guidance available on request.',
    hours: 'Prior Booking Needed',
    iconName: 'Trophy',
    image: IMAGES.tableTennis,
  },
  {
    id: 'kids-area',
    name: 'Trapezium – Kids’ Play Zone & Childcare',
    category: 'Family Experiences',
    description:
      'Dedicated children’s play zone built for joyful family stays, complemented by 24-hour advance babysitting (INR 500/hour, minimum two hours).',
    note: 'Children age 12 and under stay free in existing bedding.',
    iconName: 'Heart',
  },
  {
    id: 'wifi',
    name: 'Complimentary High-Speed Wi-Fi',
    category: 'Guest Convenience',
    description:
      'Seamless wireless connectivity across all 162 rooms, villas, dining rooms, and banquet halls.',
    iconName: 'Wifi',
  },
  {
    id: 'reception',
    name: '24/7 Front Desk & Security Concierge',
    category: 'Guest Convenience',
    description:
      'Round-the-clock reception, photo-ID verified guest security, and curated Lucknow travel desk support.',
    iconName: 'Clock',
  },
  {
    id: 'parking-ev',
    name: 'Complimentary Valet Parking & EV Charging',
    category: 'Guest Convenience',
    description:
      'Daily complimentary valet parking for resident and dining guests paired with convenient electric vehicle charging stations.',
    iconName: 'Zap',
  },
  {
    id: 'fine-dining',
    name: 'Four Signature Dining Venues',
    category: 'Dining',
    description:
      'Plum (07:00–23:00), Dum Awadhi Restaurant (19:30–22:30), Pendulum Bar (12:00–23:45), and Aurum Patisserie (09:00–21:00).',
    iconName: 'Utensils',
  },
];

export const LUCKNOW_LANDMARKS: LandmarkItem[] = [
  {
    name: 'Lulu Hypermarket & Mall',
    category: 'Shopping',
    approxTime: '~5 min drive',
    description:
      'Major retail, dining, and family entertainment destination situated right along Amar Shaheed Path near Sushant Golf City.',
    approximateNote: 'Approx. 5 min from The Centrum (subject to local traffic).',
    mapsQuery: 'Lulu+Mall+Lucknow',
  },
  {
    name: 'Ekana Cricket Stadium',
    category: 'Sports and Events',
    approxTime: '~9 min drive',
    description:
      'Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium hosting international matches, IPL fixtures, and concerts.',
    approximateNote: 'Approx. 9 min via Shaheed Path (subject to traffic).',
    mapsQuery: 'Bharat+Ratna+Shri+Atal+Bihari+Vajpayee+Ekana+Cricket+Stadium+Lucknow',
  },
  {
    name: 'Medanta Hospital',
    category: 'Transit & Healthcare',
    approxTime: '~9 min drive',
    description:
      'Leading multi-specialty tertiary healthcare centre located nearby within the Sushant Golf City / Shaheed Path corridor.',
    approximateNote: 'Approx. 9 min from the property (subject to traffic).',
    mapsQuery: 'Medanta+Hospital+Lucknow',
  },
  {
    name: 'Banking & Nearby ATM Hub',
    category: 'Transit & Healthcare',
    approxTime: '~9 min drive',
    description:
      'Convenient commercial banking and ATM access points positioned along the Sushant Golf City & Shaheed Path frontage.',
    approximateNote: 'Approx. 9 min drive (subject to traffic).',
    mapsQuery: 'Sushant+Golf+City+Lucknow+ATM',
  },
  {
    name: 'Charbagh Railway Station',
    category: 'Transit & Healthcare',
    approxTime: '~18 min drive',
    description:
      'Iconic Indo-Saracenic railway hub serving major express and heritage rail routes across Uttar Pradesh and India.',
    approximateNote: 'Approx. 18 min travel duration (subject to traffic).',
    mapsQuery: 'Lucknow+Charbagh+Railway+Station',
  },
  {
    name: 'Awadh Bus Station',
    category: 'Transit & Healthcare',
    approxTime: '~19 min drive',
    description:
      'Regional intercity bus terminus linking Lucknow smoothly with highway routes across Uttar Pradesh.',
    approximateNote: 'Approx. 19 min drive (subject to traffic).',
    mapsQuery: 'Awadh+Bus+Station+Lucknow',
  },
  {
    name: 'Chaudhary Charan Singh International Airport',
    category: 'Transit & Healthcare',
    approxTime: '~20 min drive',
    description:
      'Lucknow’s primary domestic and international air gateway connected directly via the Amar Shaheed Path expressway.',
    approximateNote: 'Approx. 20 min drive via Shaheed Path (subject to traffic).',
    mapsQuery: 'Chaudhary+Charan+Singh+International+Airport+Lucknow',
  },
  {
    name: 'Ambedkar Memorial Park',
    category: 'Culture and Heritage',
    approxTime: '~20 min drive',
    description:
      'Monumental sandstone civic park and architectural landmark spanning the Gomti Riverfront in Gomti Nagar.',
    approximateNote: 'Approx. 20 min drive (subject to traffic).',
    mapsQuery: 'Ambedkar+Memorial+Park+Lucknow',
  },
  {
    name: 'Sikandar Bagh & Old Lucknow Heritage',
    category: 'Culture and Heritage',
    approxTime: 'Heritage excursion',
    description:
      'Explore Sikandar Bagh’s historic gardens, Bara Imambara, Rumi Darwaza, Chikankari bazaars in Hazratganj, and Chowk’s Awadhi streets.',
    approximateNote: 'Ideal half-day cultural excursion (subject to traffic).',
    mapsQuery: 'Bara+Imambara+Lucknow',
  },
];

export const WEDDING_TESTIMONIALS: GuestTestimonial[] = [
  {
    quote:
      'I had a very excellent experience for my sister’s wedding. The staff is awesome—especially Saraswati, Aditya, Bhupendra, Shivam, and Pankaj. I will surely recommend visiting The Centrum once. The food was awesome.',
    author: 'Shvetank Singh',
    occasion: 'Wedding Celebration',
  },
  {
    quote:
      'The service and the food were excellent. We planned our wedding sangeet ceremony at The Centrum and it went great. Avdhesh ji, Bhoop Singh ji, Chef Ravi, and Rakesh Maharaj made it even more memorable.',
    author: 'Revanshu',
    occasion: 'Sangeet Ceremony',
  },
  {
    quote:
      'We had a really great function and enjoyed so much—the staff, service, and food were all top notch. Supervisor Avdhesh, Bhup Singh, Rakesh Maharaj, and the assistant F&B manager were exceptional.',
    author: 'Rituraj',
    occasion: 'Wedding Function',
  },
];

export const CORPORATE_TESTIMONIALS: GuestTestimonial[] = [
  {
    quote:
      'We had a great experience at The Centrum for our official Launch of IEA event. Ambience and service were top notch and everything went smoothly, with special thanks to Avdhesh and Mohsin for attentive guest care.',
    author: 'Sunil',
    occasion: 'Official Event · IEA Launch',
  },
  {
    quote:
      'Hospitality of this hotel is very nice. Service, room cleanliness, housekeeping support, and food across our business stay were consistently impressive.',
    author: 'Mitesh',
    occasion: 'Business Travel',
  },
  {
    quote:
      'We hosted the Hero Dealers Meet at The Centrum—the property is beautiful and the catering stood out across the entire multi-day programme thanks to the banquet and culinary team.',
    author: 'Nimrit',
    occasion: 'Corporate Dealers Meet',
  },
];

export const VENUE_CAPACITIES: VenueCapacitySpec[] = [
  {
    name: 'Laburnum (Grand Lawn)',
    category: 'Outdoor Lawn',
    dimensions: "186' × 110' & 83' × 143'",
    areaSqFt: '42,000 sq. ft.',
    preFunctionSqFt: 'Open-Air Estate',
    heightFt: 'Open Sky',
    socialPax: '1,450 Pax',
    theatrePax: '1,700–1,750 Pax',
    uShapePax: '—',
    clusterPax: '1,000 Pax',
    receptionPax: '2,500 Pax',
    note: 'Expansive signature outdoor wedding and grand gala lawn.',
  },
  {
    name: 'Terrarium (Pool Lawn)',
    category: 'Outdoor Lawn',
    dimensions: "140' × 40'",
    areaSqFt: '9,000 sq. ft.',
    preFunctionSqFt: 'Poolside Deck',
    heightFt: 'Open Sky',
    socialPax: '300 Pax',
    theatrePax: '350 Pax',
    uShapePax: '—',
    clusterPax: '—',
    receptionPax: '450 Pax',
    note: 'Atmosphere-rich lawn bordering the semi-Olympic swimming pool.',
  },
  {
    name: 'The Fulcrum (Ballroom 1)',
    category: 'Indoor Ballroom',
    dimensions: "68' × 69'",
    areaSqFt: '6,500 sq. ft.',
    preFunctionSqFt: '1,880 sq. ft.',
    heightFt: "32'",
    socialPax: '400 Pax',
    theatrePax: '450 Pax',
    uShapePax: '90 Pax',
    clusterPax: '210 Pax',
    receptionPax: '550 Pax',
    note: 'Column-free high-ceiling ballroom with dedicated pre-function foyer and full AV.',
  },
  {
    name: 'The Fulcrum Lawn',
    category: 'Outdoor Lawn',
    dimensions: "85' × 40'",
    areaSqFt: '5,500 sq. ft.',
    preFunctionSqFt: 'Adjoins Ballroom 1',
    heightFt: 'Open Sky',
    socialPax: '150 Pax',
    theatrePax: '—',
    uShapePax: '—',
    clusterPax: '—',
    receptionPax: '200 Pax',
    note: 'Intimate landscaped extension ideal for welcome drinks and pheras.',
  },
  {
    name: 'The Forum (Ballroom 2)',
    category: 'Indoor Ballroom',
    dimensions: "62' × 69'",
    areaSqFt: '6,200 sq. ft.',
    preFunctionSqFt: '1,880 sq. ft.',
    heightFt: "32'",
    socialPax: '400 Pax',
    theatrePax: '450 Pax',
    uShapePax: '90 Pax',
    clusterPax: '210 Pax',
    receptionPax: '550 Pax',
    note: 'Formal banquet ballroom suited to gala dinners, conferences, and receptions.',
  },
  {
    name: 'The Forum Lawn',
    category: 'Outdoor Lawn',
    dimensions: "88' × 28'",
    areaSqFt: '5,300 sq. ft.',
    preFunctionSqFt: 'Adjoins Ballroom 2',
    heightFt: 'Open Sky',
    socialPax: '150 Pax',
    theatrePax: '—',
    uShapePax: '—',
    clusterPax: '—',
    receptionPax: '200 Pax',
    note: 'Landscaped garden apron adjacent to The Forum Ballroom.',
  },
  {
    name: 'Optimum (Multipurpose Hall)',
    category: 'Multipurpose & Business',
    dimensions: "56' × 33'",
    areaSqFt: '2,000 sq. ft.',
    preFunctionSqFt: '672 sq. ft.',
    heightFt: "12'",
    socialPax: '150 Pax',
    theatrePax: '150 Pax',
    uShapePax: '30 Pax',
    clusterPax: '72 Pax',
    receptionPax: '200 Pax',
    note: 'Modular hall ideal for mid-sized seminars, workshops, and family functions.',
  },
  {
    name: 'Quantum (Business Centre)',
    category: 'Multipurpose & Business',
    dimensions: '4 Dedicated Boardrooms',
    areaSqFt: 'Custom Configurations',
    preFunctionSqFt: 'Business Lounge',
    heightFt: 'Standard Executive',
    socialPax: 'Executive Seating',
    theatrePax: 'Custom Setup',
    uShapePax: 'Boardroom Table',
    clusterPax: '—',
    receptionPax: '—',
    note: 'Four dynamic, technology-enabled boardrooms for leadership meetings and networking.',
  },
];

export const ABOUT_HERITAGE = {
  visionary: {
    name: 'Mr. Sarvesh Kumar Goel',
    role: 'The Visionary',
    image: '/src/assets/official/mr-sarvesh-goel.webp',
    quote:
      'I wanted to showcase pride towards Lucknow, to create something that would give the city the respect that was due and inspire a tourist inclination for Lucknow. That vision drove the creation of The Centrum.',
  },
  generalManager: {
    name: 'Mr. Bhagwati Pant',
    role: 'General Manager',
    image: '/src/assets/official/mr-bhagwati-pant.webp',
    quote:
      'Our mission at The Centrum goes beyond hospitality; it is about crafting memories in the timeless city of Lucknow with soulful warmth where every guest feels truly cared for.',
  },
  managementPillars: [
    'Mr. Nitya Nand Goel',
    'Mr. Rajesh Kumar Goel',
    'Mr. Ravi Shankar',
    'Mr. Manoj Kumar Goel',
  ],
  managementPillarProfiles: [
    {
      name: 'Mr. Nitya Nand Goel',
      image: '/src/assets/official/mr-nitya-nand-goel.webp',
    },
    {
      name: 'Mr. Rajesh Kumar Goel',
      image: '/src/assets/official/mr-rajesh-kumar-goel.webp',
    },
    {
      name: 'Mr. Ravi Shankar',
      image: '/src/assets/official/mr-ravi-shankar-goel.webp',
    },
    {
      name: 'Mr. Manoj Kumar Goel',
      image: '/src/assets/official/mr-manoj-kumar-goel.webp',
    },
  ],
  designSymbols: [
    {
      title: 'The Fingerprint — A Symbol of Uniqueness',
      description:
        'Inspired by the individuality of the human mind, The Fingerprint serves as The Centrum’s architectural emblem, shaping inclusive, one-of-a-kind guest spaces throughout the six-acre property.',
    },
    {
      title: 'Hand Mudras & Male-Female Door Motifs',
      description:
        'Revered yogic hand mudras symbolizing peace and calm appear across bespoke details—including handcrafted male-female motifs on entrance handles welcoming every arriving guest.',
    },
    {
      title: 'Sun-Shadow Poolside Brick Mural',
      description:
        'Installed along the signature brick wall bordering the swimming pool, sculptural relief work captures shifting daylight angles to cast expressive human-face silhouettes across the facade.',
    },
    {
      title: 'Eco-Conscious Sustainability & Design',
      description:
        'Integrated landscaping across six acres, electric vehicle charging bays, natural daylighting, and artisanal regional craft unite five-star comfort with environmental stewardship.',
    },
  ],
  institutionalMentions: [
    {
      quote:
        'The Centrum has been established under the UP Investors Summit-2018 organized by the state government. This hotel plays a meaningful role in introducing visitors to Uttar Pradesh’s cultural heritage and boundless growth.',
      speaker: 'Shri Adityanath Yogi Ji',
      designation: 'Chief Minister of Uttar Pradesh',
    },
    {
      quote:
        'Lucknow’s cultural and craft heritage has been thoughtfully woven into The Centrum’s architecture, with special care for greenery—making it ideal for both conventions and staycations.',
      speaker: 'Shri Jaiveer Singh Ji',
      designation: 'Minister of Tourism & Culture (U.P.)',
    },
    {
      quote:
        'While upholding the timeless traditions of the City of Nawabs, The Centrum embraces contemporary world-class hospitality, promoting tourism and regional employment across Uttar Pradesh.',
      speaker: 'Shri Durga Shankar Mishra Ji',
      designation: 'Former Chief Secretary, Government of U.P.',
    },
  ],
};

export const ARCHIVED_OFFERS: ArchivedItem[] = [
  {
    title: 'Navratri Special Festive Thali',
    category: 'Festive Dining · Plum',
    summary:
      'Specially curated pure vegetarian Navratri Thali celebrating devotion, seasonal produce, and festive tradition at Plum.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Monsoon Corn Festival',
    category: 'Seasonal Dining · August Edition',
    summary:
      'Chef-curated monsoon corn specialties—roasted, spiced, buttered, and steamed—hosted at The Centrum (21–30 August).',
    status: 'Expired (Archived)',
  },
  {
    title: 'A Grand Independence Day Brunch',
    category: 'Holiday Brunch · 15 August',
    summary:
      'Tricolour-inspired regional spreads and live culinary counters celebrating Independence Day with the family.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Asian Nights Dinner Showcase',
    category: 'Specialty Dinner · Plum',
    summary:
      'Pan-Asian culinary showcase featuring yakitori, fresh sushi rolls, Thai skewers, and regional wok dishes.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Daawat-e-Aam Mango Festival',
    category: 'Summer Menu · Malihabad Tribute',
    summary:
      'Celebration of Lucknow’s beloved mango season with bespoke mango desserts, beverages, and summer delicacies.',
    status: 'Expired (Archived)',
  },
  {
    title: 'IPL Live Screenings & Pour Specials',
    category: 'Match Nights · Pendulum Bar',
    summary:
      'Live rooftop cricket screenings paired with curated stadium snacks and match-evening pours.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Mexican Food Festival & Classics by the Pool',
    category: 'Pop-Up & Brunch Series',
    summary:
      'Special culinary festivals including Mexican street classics at Plum and Sunday vintage-themed poolside brunches.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Christmas Brunch & Mother’s Day Dinner',
    category: 'Annual Calendar',
    summary:
      'Annual festive brunches, Armed Forces Day tribute menus, Bengali food fests, and monsoon chai-nasta pop-ups.',
    status: 'Expired (Archived)',
  },
];

export const ARCHIVED_EVENTS: ArchivedItem[] = [
  {
    title: 'Traditional Cake Mixing Ceremony & Festive Hi-Tea',
    category: 'Holiday Tradition',
    summary:
      'Warm pre-Christmas ceremony featuring spiced dry fruits, live music, and a curated festive hi-tea gathering.',
    status: 'Expired (Archived)',
  },
  {
    title: 'MASQUERADE | New Year Celebration',
    category: 'New Year’s Eve Gala',
    summary:
      'Grand New Year celebration with celebrity DJ entertainment, lavish buffet dinner, champagne toast, and family kids’ zone.',
    status: 'Expired (Archived)',
  },
  {
    title: 'Frosted Dusk Sundowner & Headliners Nights',
    category: 'Rooftop & Music',
    summary:
      'High-energy DJ sundowners, Halloween Nights of Shadows editions, and celebrity after-party gatherings hosted at The Centrum.',
    status: 'Expired (Archived)',
  },
  {
    title: 'International Yoga Day & Aqua Yoga Sessions',
    category: 'Elysium Wellness',
    summary:
      'Three-day mindfulness yoga training and poolside aqua yoga sessions marking International Yoga Day (18–21 June).',
    status: 'Expired (Archived)',
  },
];

export const TRAVEL_STORIES = [
  {
    category: 'Heritage & Landmarks',
    title: 'Sikandar Bagh, Hazratganj & Old Lucknow',
    summary:
      'Walk through the historic 1857 gardens of Sikandar Bagh, monumental Bara Imambara, Rumi Darwaza, and contemporary theatre spaces across the city.',
  },
  {
    category: 'Savor Lucknow’s Flavors',
    title: 'From Dum Pukht Feasts to Morning Kachori & Chai',
    summary:
      'Explore Lucknow’s seasonal menus—winter Nihari & Galouti kebabs, Malihabad summer mangoes, saffron sweets, and chaat trails.',
  },
  {
    category: 'Journey Beyond Lucknow',
    title: 'Excursions to Mahoba, Orchha, Barabanki, Agra & Varanasi',
    summary:
      'Use The Centrum as a comfortable base for handloom trails in Barabanki & Mubarakpur, Chandela temples in Mahoba, or heritage cities across U.P.',
  },
];

export const HOTEL_POLICIES = {
  privacy: [
    {
      heading: 'The Centrum Data Protection Summary',
      body: 'In accordance with GDPR principles, Anahita Hospitality LLP (The Centrum, Lucknow) collects personal details—including guest name, contact coordinates, stay dates, dining preferences, and corporate billing details—solely to manage reservations, banquets, and guest service expectations.',
    },
    {
      heading: 'How Guest Information Is Used & Protected',
      body: 'Guest data is safeguarded against unauthorized access, disclosure, or alteration and is retained only as long as necessary to fulfil hospitality services or legal requirements. Third-party payment or reservation providers are contractually barred from selling or transferring guest data.',
    },
    {
      heading: 'Minor Privacy & Email Security Notice',
      body: 'The Centrum does not knowingly collect personal details from individuals under 18 years of age without parental consent. Guests are advised never to transmit credit card numbers or sensitive details via unencrypted email. Direct privacy inquiries may be emailed to reservations@thecentrum.in.',
    },
  ],
  terms: [
    {
      heading: 'Check-In, Check-Out & Identification',
      body: 'Standard Check-in Time: 2:00 PM | Standard Check-out Time: 12:00 PM. Valid Indian Government photo identification with address (Passport, Aadhaar Card, Driving Licence, or Voter ID) is mandatory for all occupying adults; foreign nationals must present a valid passport and visa upon arrival.',
    },
    {
      heading: 'Early Arrival & Late Check-Out',
      body: 'Arrivals prior to 9:00 AM incur one full night’s room charge; arrivals between 9:00 AM and 2:00 PM incur 50% of the room rate (subject to availability). Late check-outs between 12:00 noon and 6:00 PM are billed at 50% of one night’s tariff; departures after 6:00 PM incur a full night’s tariff.',
    },
    {
      heading: 'Family Plan, Extra Bed & Childcare',
      body: 'Children aged 12 and under stay complimentary using existing room bedding. Extra bed / adult occupancy is charged at INR 1,500 + taxes per night (maximum one extra bed per room). Babysitting services are available with 24 hours’ advance notice at INR 500/hour (minimum two hours).',
    },
    {
      heading: 'Valet Parking, Visitors & Facility Age Rules',
      body: 'Complimentary valet parking is provided daily (parked at owners’ risk; overnight parking strictly for checked-in guests). Unregistered visitors are permitted only in public restaurants and lounges. Use of the swimming pool, gym, and spa is restricted to guests aged 16+ (guests 15 and under must be accompanied by an adult guardian).',
    },
    {
      heading: 'Outside Food, Photography & Property Safety',
      body: 'Outside food, beverages, hazardous materials, hookah, firearms, gambling equipment, and unauthorized commercial cameras or drones are not permitted on premises without prior written management approval. All guest rooms undergo routine 24-hour occupation checks and CCTV monitors public zones.',
    },
  ],
  refund: [
    {
      heading: 'Reservation Guarantee & Advance Notice',
      body: 'All bookings must be guaranteed via credit card, advance payment, or corporate deposit. Standard reservations may be cancelled without retention charges up to 48–72 hours prior to the check-in date (exact cut-off follows your official booking confirmation voucher).',
    },
    {
      heading: 'Late Cancellation, No-Show & Refund Timeline',
      body: 'Reservations marked non-refundable or non-cancellable are charged upon booking. Late cancellations or no-shows incur full stay retention including taxes. Approved refunds are processed back to the original account or card within a minimum of 15 bank working days.',
    },
    {
      heading: 'Weddings & Banquet Contracts',
      body: 'Banquet deposits, date modifications, and event cancellation schedules are governed by the executed event contract with The Centrum Banquet Sales team (banquetsales@thecentrum.in · +91 72228 52222 / 0522-6722222).',
    },
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'arch-1',
    title: 'The Centrum Exterior & Grounds',
    category: 'Hotel Architecture',
    caption: 'Contemporary architectural arrival across six landscaped acres in Sushant Golf City.',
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
    caption: 'Spacious 26.3 m² Deluxe Room with contemporary decor and private balcony.',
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
    caption: 'Signature 46.5 m² suite with distinct living room and garden views.',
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
    caption: 'Intimate specialty dining dedicated to Lucknow’s Awadhi cuisine (07:30 PM – 10:30 PM).',
    image: IMAGES.dumDining,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-2',
    title: 'Plum Multi-Cuisine Restaurant',
    category: 'Dining',
    caption: 'Bright contemporary dining room with live kitchen and buffet (07:00 hrs – 23:00 hrs).',
    image: IMAGES.plumDining2,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-3',
    title: 'Pendulum Bar',
    category: 'Dining',
    caption: 'Open rooftop lounge and bar overlooking the city skyline (12:00 PM – 11:45 PM).',
    image: IMAGES.pendulumBar,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'dining-4',
    title: 'Aurum – The Patisserie',
    category: 'Dining',
    caption: 'Artisanal bakery and coffee lounge (09:00 AM – 09:00 PM).',
    image: IMAGES.aurumPatisserie,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'spa-1',
    title: 'Elysium Wellness Centre',
    category: 'Spa & Wellness',
    caption: 'Serene spa and salon sanctuary open daily 07:00 AM – 07:00 PM.',
    image: IMAGES.elysiumSpa,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'spa-2',
    title: 'Yoga Sanctuary at Elysium',
    category: 'Spa & Wellness',
    caption: 'Dedicated meditation and yoga space guided by wellness instructors.',
    image: IMAGES.yogaSanctuary,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'pool-1',
    title: 'Semi-Olympic Swimming Pool',
    category: 'Swimming Pool',
    caption: 'Expansive outdoor swimming pool surrounded by resort loungers and kids’ pool.',
    image: IMAGES.poolView,
    imageFocus: 'object-center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    isIllustrative: false,
  },
  {
    id: 'sports-1',
    title: 'Indoor Squash Court',
    category: 'Sports & Recreation',
    caption: 'Championship-standard indoor squash court.',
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
    id: 'sports-3',
    title: 'Half-Size Basketball Court',
    category: 'Sports & Recreation',
    caption: 'Open-air basketball court with pro-grade flooring.',
    image: IMAGES.basketballCourt,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'sports-4',
    title: 'Table Tennis & Billiards',
    category: 'Sports & Recreation',
    caption: 'Indoor recreational lounges for table tennis and billiards.',
    image: IMAGES.tableTennis,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'event-1',
    title: 'Laburnum & Celebration Lawns',
    category: 'Weddings & Events',
    caption: 'Expansive outdoor celebration lawns hosting up to 2,500 reception guests.',
    image: IMAGES.weddingLawn,
    imageFocus: 'object-center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
    isIllustrative: false,
  },
  {
    id: 'event-2',
    title: 'The Fulcrum Ballroom',
    category: 'Weddings & Events',
    caption: '6,500 sq. ft. column-free banquet ballroom with 32 ft ceiling.',
    image: IMAGES.fulcrumHall,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'event-3',
    title: 'Quantum Business Centre',
    category: 'Weddings & Events',
    caption: 'Four technology-enabled executive boardrooms for conferences.',
    image: IMAGES.quantumBoardroom,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
  {
    id: 'surround-1',
    title: 'Property Gardens & Courtyards',
    category: 'Surroundings',
    caption: 'Six acres of green landscaped grounds framing The Centrum in Sushant Golf City.',
    image: IMAGES.aboutGallery1,
    imageFocus: 'object-center',
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What types of accommodations are available at The Centrum?',
    answer:
      'The Centrum offers 162 accommodations across six distinct categories: Deluxe Room (26.3 m²), Premium Room (26.3 m²), Executive Suite (32.5 m²), Junior Suite (32.5 m²), The Centrum Suite (46.5 m²), and The Centrum Villas (67 m²), including an enclave of 30 handcrafted suites and 10 private villas.',
  },
  {
    question: 'What are check-in, check-out, and family stay policies?',
    answer:
      'Standard check-in is 2:00 PM and check-out is 12:00 PM. Children aged 12 and under stay free using existing bedding; extra beds are INR 1,500 + taxes per night (max 1 extra bed). Valid government photo ID (or passport & visa for foreign guests) is mandatory at check-in.',
  },
  {
    question: 'What are the dining venues and opening times?',
    answer:
      'Guests enjoy four venues: Plum Multi-Cuisine Restaurant with live kitchen & buffet (07:00 hrs – 23:00 hrs), Dum – The Awadhi Restaurant (07:30 PM – 10:30 PM), Pendulum Bar rooftop lounge (12:00 PM – 11:45 PM), and Aurum – The Patisserie (09:00 AM – 09:00 PM).',
  },
  {
    question: 'What wellness, sports, and family facilities can guests enjoy?',
    answer:
      'Facilities include a semi-Olympic swimming pool with kids’ pool, Elysium Wellness Centre & Salon (07:00 AM – 07:00 PM), modern gym, yoga sanctuary, indoor squash court, outdoor tennis & half-size basketball courts, billiards lounge, table tennis, Trapezium Kids’ Play Zone, EV charging, and complimentary valet parking.',
  },
  {
    question: 'Is The Centrum suitable for destination weddings and corporate conferences?',
    answer:
      'Yes. The six-acre estate features Laburnum Lawn (42,000 sq. ft., up to 2,500 reception guests), Terrarium Pool Lawn (9,000 sq. ft., up to 450 guests), The Fulcrum (6,500 sq. ft., 32 ft ceiling) and The Forum (6,200 sq. ft.) ballrooms, Optimum Hall (2,000 sq. ft.), and 4 Quantum business boardrooms.',
  },
  {
    question: 'How close is The Centrum to Lucknow Airport, stadiums, and landmarks?',
    answer:
      'Located in Sushant Golf City along Amar Shaheed Path, The Centrum is approximately 5 min from Lulu Mall, 9 min from Ekana Cricket Stadium & Medanta Hospital, 18 min from Charbagh Railway Station, and 20 min from Chaudhary Charan Singh International Airport and Ambedkar Park (subject to traffic).',
  },
];
