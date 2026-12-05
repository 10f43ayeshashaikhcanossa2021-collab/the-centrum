import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Phone,
  MapPin,
  ExternalLink,
  Compass,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  DINING_VENUES,
  HOTEL_INFO,
  IMAGES,
  LUCKNOW_LANDMARKS,
  ROOMS,
  WEDDING_TESTIMONIALS,
} from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { useBooking } from '../layouts/MainLayout';

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Luxury Accommodation',
    description: '162 contemporary rooms, suites, and private villas spanning 26.3 m² to 67 m².',
    to: '/accommodation',
    image: IMAGES.deluxeRoom,
    focus: 'object-center',
  },
  {
    index: '02',
    title: 'Poolside Elegance',
    description: 'Semi-Olympic outdoor swimming pool surrounded by serene resort decks and lawns.',
    to: '/amenities',
    image: IMAGES.poolView,
    focus: 'object-center',
  },
  {
    index: '03',
    title: 'Elysium Wellness Centre',
    description: 'Dedicated spa therapies, fitness studio, and tranquil yoga spaces for rejuvenation.',
    to: '/wellness',
    image: IMAGES.elysiumSpa,
    focus: 'object-center',
  },
  {
    index: '04',
    title: 'Fine Dining',
    description: 'Four culinary destinations spanning Awadhi heritage, multi-cuisine, rooftop lounge, and patisserie.',
    to: '/dining',
    image: IMAGES.dumDining,
    focus: 'object-center',
  },
  {
    index: '05',
    title: 'Weddings & Celebrations',
    description: 'Landscaped lawns, poolside settings, and bespoke banquet halls for milestone gatherings.',
    to: '/weddings-celebrations',
    image: IMAGES.weddingLawn,
    focus: 'object-center',
  },
  {
    index: '06',
    title: 'Sports & Recreation',
    description: 'Squash, billiards, table tennis, tennis court, and active leisure across the grounds.',
    to: '/amenities',
    image: IMAGES.squashCourt,
    focus: 'object-center',
  },
];

export const HomePage: React.FC = () => {
  useDocumentMeta({
    title: 'The Centrum, Lucknow – Five-Star Luxury Hotel & Resort',
    description:
      'Discover contemporary five-star luxury at The Centrum in Sushant Golf City, Lucknow. Explore 162 rooms, suites, villas, fine dining, Elysium Wellness Centre, and event lawns.',
  });

  const { openBooking } = useBooking();
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const weddingSectionRef = useRef<HTMLElement>(null);
  const [useFallbackImage, setUseFallbackImage] = useState(false);

  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 750], [1, 1.09]);
  const heroY = useTransform(scrollY, [0, 750], [0, 90]);
  const heroContentOpacity = useTransform(scrollY, [0, 480], [1, 0.25]);

  const { scrollYProgress: weddingProgress } = useScroll({
    target: weddingSectionRef,
    offset: ['start end', 'end start'],
  });
  const weddingBgY = useTransform(weddingProgress, [0, 1], [-28, 28]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setUseFallbackImage(true);
      });
    }
  }, [shouldReduceMotion]);

  const showFallback = Boolean(shouldReduceMotion) || useFallbackImage;

  return (
    <div>
      {/* SECTION 1 & 2: CINEMATIC VIDEO HERO */}
      <section className="relative min-h-[94vh] flex items-end pb-14 sm:pb-24 pt-28 overflow-hidden bg-[#1F1108] text-[#FAF6F1]">
        <motion.div
          style={shouldReduceMotion ? undefined : { scale: heroScale, y: heroY }}
          className="absolute inset-0 origin-center"
        >
          {/* Poster / fallback layer behind video and for reduced-motion or blocked autoplay */}
          <img
            src={IMAGES.heroResort}
            alt="The Centrum, Lucknow hotel exterior and landscaped courtyard"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />

          {!showFallback && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={IMAGES.heroResort}
              aria-hidden="true"
              onError={() => setUseFallbackImage(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            >
              <source src="/videos/centrum-showreel.mp4" type="video/mp4" />
            </video>
          )}
        </motion.div>

        {/* Measured multi-stop scrim for crisp luxury editorial contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F1108] via-[#1F1108]/55 to-[#1F1108]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F1108]/85 via-[#1F1108]/35 to-transparent"
        />

        {/* Subtle editorial frame accent on wide viewports */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-8 top-24 bottom-8 border border-[#FAF6F1]/10"
        />

        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: heroContentOpacity }}
          className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-8 w-full"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs tracking-[0.28em] uppercase text-[#D5B596] mb-4">
              Sushant Golf City · Lucknow
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[72px] leading-[1.03] font-normal tracking-tight text-[#FAF6F1]">
              Experience a New Dimension of Luxury.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#FAF6F1]/85 max-w-xl leading-relaxed">
              Discover contemporary elegance, exceptional hospitality, and moments of relaxation at
              The Centrum, Lucknow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-7 py-3.5 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#D5B596] hover:text-[#1F1108] transition-colors whitespace-nowrap"
              >
                Book a Stay
              </button>
              <a
                href="#hotel-introduction"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#FAF6F1]/45 text-[#FAF6F1] text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/10 hover:border-[#D5B596] transition-colors whitespace-nowrap"
              >
                Explore the Hotel <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF6F1]/75">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Five-Star Certified Resort</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">162 Rooms, Suites & Villas</span>
              <span aria-hidden="true">·</span>
              <span>Sushant Golf City, Lucknow</span>
            </div>
            <a
              href="#hotel-introduction"
              aria-label="Scroll to Hotel Introduction"
              className="inline-flex items-center gap-2 text-[#D5B596] hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>Scroll to Discover</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: HOTEL INTRODUCTION */}
      <section id="hotel-introduction" className="py-20 sm:py-28 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-3">
                Contemporary Five-Star Sanctuary
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12] leading-[1.12]">
                Architectural Calm in Sushant Golf City, Lucknow.
              </h2>
              <p className="mt-6 text-base text-[#685243] leading-relaxed">
                Nestled within six acres of serene landscaped grounds in Sushant Golf City, The
                Centrum reimagines urban resort living in Uttar Pradesh’s capital. Certified as a
                five-star property by the Ministry of Tourism, Government of India following HRACC
                recommendation, the hotel pairs contemporary architecture with tranquil courtyards.
              </p>
              <p className="mt-4 text-base text-[#685243] leading-relaxed">
                Across 162 guest rooms, 30 handcrafted suites, and 10 private villas, guests
                encounter bespoke timber finishes, private balconies, four signature dining venues,
                and the restorative Elysium Wellness Centre.
              </p>

              <div className="mt-10 pt-8 border-t border-[#E4D8CA] grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <div className="font-serif text-3xl text-[#341F12] tabular-nums">6 Acres</div>
                  <div className="text-xs text-[#685243] mt-1">Landscaped Resort Estate</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-[#341F12] tabular-nums">162</div>
                  <div className="text-xs text-[#685243] mt-1">Rooms, Suites & Villas</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-[#341F12] tabular-nums">4</div>
                  <div className="text-xs text-[#685243] mt-1">Culinary Destinations</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-[#341F12]">5-Star</div>
                  <div className="text-xs text-[#685243] mt-1">Ministry of Tourism Certified</div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#341F12] hover:text-[#70421C] transition-colors"
                >
                  Read Our Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={HOTEL_INFO.virtualTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#70421C] hover:text-[#341F12] transition-colors"
                >
                  Official Virtual Tour <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src="/assets/aistudio/images__18__2cfdfe8f.jpg"
                alt="Aerial view of The Centrum, Lucknow resort, lawns, and outdoor sports courts"
                objectPosition="object-[50%_25%]"
                className="h-full min-h-[420px] lg:min-h-[580px] border border-[#E4D8CA]"
                priority
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOTEL HIGHLIGHTS */}
      <section className="py-20 sm:py-24 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-2">
                Curated Resort Living
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12]">
                The Centrum Highlights
              </h2>
            </div>
            <p className="text-sm text-[#685243] max-w-md leading-relaxed">
              Every wing of the property balances quiet sanctuary with thoughtfully appointed
              recreation, dining, and celebration spaces.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <TiltCard className="bg-[#FAF6F1] border border-[#E4D8CA] h-full group">
                  <Link to={item.to} className="flex flex-col h-full">
                    <div className="overflow-hidden aspect-[4/3]">
                      <EditorialImage
                        src={item.image}
                        alt={item.title}
                        objectPosition={item.focus}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#70421C] tracking-widest mb-2 tabular-nums">
                          {item.index}.
                        </div>
                        <h3 className="font-serif text-2xl text-[#341F12] group-hover:text-[#70421C] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#685243] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-[#E4D8CA] flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#341F12]">
                        <span>Discover</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ACCOMMODATION PREVIEW (ALL 6 CATEGORIES) */}
      <section className="py-20 sm:py-28 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-2">
                Six Distinct Sanctuaries
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12]">
                Rooms, Suites & Private Villas
              </h2>
            </div>
            <Link
              to="/accommodation"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#341F12] border-b border-[#341F12] pb-1 hover:text-[#70421C] hover:border-[#70421C] transition-colors self-start md:self-auto"
            >
              Compare All 6 Categories <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROOMS.map((room, idx) => (
              <Reveal key={room.slug} delay={idx * 0.05}>
                <TiltCard className="bg-white border border-[#E4D8CA] flex flex-col h-full group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <EditorialImage
                      src={room.image}
                      alt={`${room.name} at The Centrum, Lucknow`}
                      objectPosition={room.imageFocus}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#685243] mb-2 tabular-nums">
                        <span>{room.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{room.area}</span>
                        <span aria-hidden="true">·</span>
                        <span>{room.view}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-[#341F12]">{room.name}</h3>
                      <p className="mt-2.5 text-sm text-[#685243] leading-relaxed">
                        {room.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E4D8CA] space-y-4">
                      <div className="text-xs text-[#70421C] font-medium">
                        Check availability and rates
                      </div>
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/accommodation/${room.slug}`}
                          className="flex-1 text-center py-2.5 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#341F12] hover:text-[#FAF6F1] transition-colors whitespace-nowrap"
                        >
                          Explore Room
                        </Link>
                        <button
                          type="button"
                          onClick={() => openBooking(room.name)}
                          className="flex-1 text-center py-2.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#1F1108] transition-colors whitespace-nowrap"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: DINING EXPERIENCES */}
      <section className="py-20 sm:py-28 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-2">
                Culinary Destinations
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF6F1]">
                Four Distinct Dining Worlds
              </h2>
            </div>
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D5B596] hover:text-white transition-colors self-start md:self-auto"
            >
              Explore All Venues <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DINING_VENUES.map((venue, idx) => (
              <Reveal key={venue.slug} delay={idx * 0.06}>
                <TiltCard className="border border-white/15 bg-[#1F1108] group overflow-hidden">
                  <Link to={`/dining/${venue.slug}`} className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[260px]">
                      <EditorialImage
                        src={venue.image}
                        alt={`${venue.name} – ${venue.subtitle}`}
                        objectPosition={venue.imageFocus}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#D5B596] tracking-wider uppercase">
                          {venue.subtitle}
                        </div>
                        <h3 className="font-serif text-3xl text-[#FAF6F1] mt-1 group-hover:text-[#D5B596] transition-colors">
                          {venue.name}
                        </h3>
                        <p className="mt-3 text-sm text-[#FAF6F1]/75 leading-relaxed">
                          {venue.shortDescription}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#FAF6F1]/70">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          {venue.timings ? (
                            <>
                              <Clock className="w-3.5 h-3.5 text-[#D5B596]" /> {venue.timings}
                            </>
                          ) : (
                            venue.setting
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#D5B596] uppercase tracking-widest">
                          View Venue <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WELLNESS & RECREATION */}
      <section className="py-20 sm:py-28 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6">
              <EditorialImage
                src={IMAGES.elysiumSpa}
                alt="Elysium Wellness Centre serene limestone and water reflection sanctuary"
                className="h-full min-h-[380px] lg:min-h-[500px] border border-[#E4D8CA]"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-3">
                Wellness & Active Leisure
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12] leading-[1.12]">
                Elysium Wellness Centre & Recreation
              </h2>
              <p className="mt-5 text-base text-[#685243] leading-relaxed">
                Designed as a sanctuary within a sanctuary, Elysium Wellness Centre invites guests
                to slow their pace through spa therapies, guided yoga, a fully equipped fitness
                studio, and laps across our semi-Olympic outdoor swimming pool.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-y-4 gap-x-6 py-6 border-y border-[#E4D8CA] text-sm text-[#241811]">
                <div>Elysium Spa Therapies</div>
                <div>Semi-Olympic Swimming Pool</div>
                <div>Modern Fitness Centre</div>
                <div>Yoga & Mindfulness</div>
                <div>Squash & Billiards</div>
                <div>Table Tennis & Tennis</div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/wellness"
                  className="px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                >
                  Explore Elysium
                </Link>
                <Link
                  to="/amenities"
                  className="px-6 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F1EAE1] transition-colors"
                >
                  View All Amenities
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 8: WEDDINGS & EVENTS WITH SUBTLE DEPTH PARALLAX */}
      <section
        ref={weddingSectionRef}
        className="relative py-24 sm:py-32 bg-[#1F1108] text-[#FAF6F1] overflow-hidden"
      >
        <motion.img
          style={shouldReduceMotion ? undefined : { y: weddingBgY }}
          src={IMAGES.weddingLawn}
          alt="The Forum Lawn and wedding venue at The Centrum, Lucknow"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-[118%] -top-[9%] object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F1108] via-[#1F1108]/85 to-[#1F1108]/60"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
              Celebrations & Conferences
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12]">
              Weddings, Lawn Receptions & Executive Gatherings
            </h2>
            <p className="mt-5 text-base text-[#FAF6F1]/80 leading-relaxed">
              From intimate pre-wedding ceremonies and starlit poolside receptions to structured
              corporate summits, The Centrum offers expansive landscaped lawns, refined banquet
              halls, and dedicated event hospitality.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/weddings-celebrations"
                className="px-7 py-3.5 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D5B596] hover:text-[#1F1108] transition-colors"
              >
                Plan Your Event
              </Link>
              <Link
                to="/meetings-events"
                className="px-7 py-3.5 border border-[#FAF6F1]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/10 transition-colors"
              >
                Corporate Meetings
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: VERIFIED GUEST TESTIMONIALS */}
      <section className="py-16 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                You Said About Us · Unique Moments
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12]">
                Memorable Stays & Celebrations
              </h2>
            </div>
            <p className="text-xs text-[#685243] max-w-sm leading-relaxed">
              Share your experience using{' '}
              <span className="font-medium text-[#341F12]">{HOTEL_INFO.social.hashtag}</span> and tag{' '}
              <span className="font-medium text-[#341F12]">{HOTEL_INFO.social.handle}</span>.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {WEDDING_TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 0.05}>
                <blockquote className="bg-[#FAF6F1] border border-[#E4D8CA] p-7 h-full flex flex-col justify-between hover:border-[#77553C]/50 transition-colors">
                  <p className="text-sm text-[#241811] leading-relaxed italic">“{item.quote}”</p>
                  <footer className="mt-6 pt-4 border-t border-[#E4D8CA]">
                    <div className="font-serif text-xl text-[#341F12]">{item.author}</div>
                    <div className="text-xs uppercase tracking-wider text-[#70421C] mt-0.5">
                      {item.occasion}
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: LOCATION & NEARBY ATTRACTIONS */}
      <section className="py-20 sm:py-28 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-2">
                  Location & Connectivity
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                  Sushant Golf City, Lucknow
                </h2>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#685243]">
                <MapPin className="w-4 h-4 text-[#70421C] shrink-0 mt-1" />
                <p className="leading-relaxed">{HOTEL_INFO.address.full}</p>
              </div>
              <p className="text-sm text-[#685243] leading-relaxed">
                Positioned along the Amar Shaheed Path corridor, the hotel provides smooth access
                to Lucknow’s modern commercial hubs, healthcare centres, sports arenas, and
                transit terminals.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={HOTEL_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                >
                  Get Directions <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/travel-guide"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F1EAE1] transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" /> Travel Guide
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="bg-white border border-[#E4D8CA] divide-y divide-[#E4D8CA]">
                {LUCKNOW_LANDMARKS.slice(0, 7).map((place) => (
                  <div
                    key={place.name}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF6F1]/70 transition-colors"
                  >
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-[#70421C]">
                        {place.category}
                      </div>
                      <h3 className="font-serif text-xl text-[#341F12]">{place.name}</h3>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-sm font-medium text-[#341F12] tabular-nums">
                        {place.approxTime}
                      </div>
                      <p className="text-xs text-[#685243] max-w-xs">{place.approximateNote}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL BOOKING CTA & DIRECT BOOKING BENEFITS */}
      <section className="py-20 sm:py-24 bg-[#F1EAE1] border-t border-[#E4D8CA]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.24em] uppercase text-[#70421C] mb-3">
              Reservations & Direct Benefits
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12]">
              Your Next Extraordinary Stay Begins Here.
            </h2>
            <p className="mt-4 text-base text-[#685243] max-w-xl mx-auto leading-relaxed">
              Book direct for the best available rates, exclusive direct privileges, and zero hidden
              booking fees. Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              {HOTEL_INFO.directBookingBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-[#FAF6F1] border border-[#E4D8CA] p-5 hover:border-[#77553C]/50 transition-colors"
                >
                  <div className="font-serif text-xl text-[#341F12]">{benefit.title}</div>
                  <p className="mt-1.5 text-xs text-[#685243] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-7 py-3.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Book Your Stay
              </button>
              <Link
                to="/contact-us"
                className="px-7 py-3.5 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
              >
                Contact the Hotel
              </Link>
              <a
                href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-[#341F12] hover:text-[#70421C] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> Call {HOTEL_INFO.contact.reservationMobile}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
