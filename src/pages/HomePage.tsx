import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Phone,
  MapPin,
  ExternalLink,
  Compass,
  Clock,
  ArrowDown,
  Utensils,
  Wifi,
  Waves,
  Leaf,
  SquareParking,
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
import { IntroCurtain } from '../components/IntroCurtain';
import { SplitHeadline } from '../components/SplitHeadline';
import { ClipRevealImage } from '../components/ClipRevealImage';
import { PinnedExperienceGallery } from '../components/PinnedExperienceGallery';
import { FingerprintMark } from '../components/FingerprintBackdrop';
import { useBooking } from '../layouts/MainLayout';
import { useSmoothScroll } from '../lib/lenisContext';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_AMENITIES = [
  {
    title: 'Fine Dining',
    description: 'Diverse culinary delights await at our multiple restaurants, bar and bakery.',
    icon: Utensils,
  },
  {
    title: 'Free Wi-Fi',
    description: 'Seamless, high-speed Wi-Fi access, complimentary for all guests.',
    icon: Wifi,
  },
  {
    title: 'Swimming pool',
    description: 'Immerse in tranquility: dive into relaxation in our serene pool.',
    icon: Waves,
  },
  {
    title: 'Electric Car Charging',
    description:
      'Convenient, eco-friendly charging stations available for your electric transport.',
    icon: Leaf,
  },
  {
    title: '24/7 Reception',
    description:
      'Always available to assist with your needs, our front desk is open round the clock.',
    icon: Clock,
  },
  {
    title: 'Parking space',
    description: 'Spacious and secure parking available, ensuring a hassle-free visit.',
    icon: SquareParking,
  },
];

export const HomePage: React.FC = () => {
  useDocumentMeta({
    title: 'The Centrum, Lucknow – Five-Star Luxury Hotel & Resort',
    description:
      'Discover contemporary five-star luxury at The Centrum in Sushant Golf City, Lucknow. Explore 162 rooms, suites, villas, fine dining, Elysium Wellness Centre, and event lawns.',
  });

  const { openBooking } = useBooking();
  const { scrollTo } = useSmoothScroll();

  const pageRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroSubCopyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const celebrationBgRef = useRef<HTMLImageElement>(null);

  const [useFallbackImage, setUseFallbackImage] = useState(false);
  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return sessionStorage.getItem('centrum_intro_played') === '1';
  });

  // Video playback & reduced-motion check
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setUseFallbackImage(true);
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setUseFallbackImage(true);
      });
    }
  }, []);

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero gentle entry zoom + scrubbed parallax depth on scroll across all devices
      if (heroMediaRef.current && heroSectionRef.current) {
        gsap.fromTo(
          heroMediaRef.current,
          { scale: 1.08 },
          { scale: 1.0, duration: 2.2, ease: 'power2.out' }
        );

        gsap.to(heroMediaRef.current, {
          yPercent: 12,
          scale: 1.1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        if (heroContentRef.current) {
          gsap.to(heroContentRef.current, {
            y: -36,
            opacity: 0.25,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }

      // Celebrations atmospheric parallax background
      if (celebrationBgRef.current) {
        gsap.fromTo(
          celebrationBgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.08,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: celebrationBgRef.current?.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.05,
            },
          }
        );
      }

      // Subtle scroll-depth drift on staggered Collection copy blocks
      gsap.utils.toArray<HTMLElement>('[data-collection-copy]').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0.88 },
          {
            y: -18,
            opacity: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.05,
            },
          }
        );
      });

      // Staggered editorial blocks (metrics, testimonials, landmarks)
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Reveal hero body & CTA cleanly right after intro finishes
  useEffect(() => {
    if (!introDone || !heroSubCopyRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(heroSubCopyRef.current, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroSubCopyRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.18, ease: 'power3.out' }
      );
    }, heroSubCopyRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <div ref={pageRef} className="bg-[#0B0907] text-[#FAF6F1]">
      <IntroCurtain onComplete={() => setIntroDone(true)} />

      {/* =========================================================================
          CHAPTER 1: CINEMATIC FULL-SCREEN SHOWREEL HERO
      ========================================================================= */}
      <section
        ref={heroSectionRef}
        className="relative min-h-[100svh] flex items-end pb-12 sm:pb-20 pt-28 overflow-hidden bg-[#0B0907] text-[#FAF6F1]"
      >
        <div
          ref={heroMediaRef}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <img
            src={IMAGES.heroResort}
            alt="The Centrum, Lucknow hotel exterior and landscaped courtyard"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />

          {!useFallbackImage && (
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
        </div>

        {/* Measured obsidian gradient scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-[#0B0907]/50 to-[#0B0907]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0907]/85 via-[#0B0907]/35 to-transparent"
        />

        {/* Distinct golden biometric fingerprints over dark hero scrim */}
        <FingerprintMark
          variant={11}
          surface="dark"
          rotation={14}
          parallaxY={20}
          opacityClassName="opacity-[0.16]"
          className="absolute -right-16 top-20 w-60 h-72 sm:w-80 sm:h-[384px] z-[2]"
        />
        <FingerprintMark
          variant={12}
          surface="dark"
          rotation={-18}
          parallaxY={-16}
          opacityClassName="opacity-[0.15]"
          className="hidden sm:block absolute -left-20 bottom-20 w-56 h-68 sm:w-72 sm:h-[346px] z-[2]"
        />

        {/* Hairline champagne outer margin frame on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-8 top-24 bottom-8 border border-[#E5CFAF]/12"
        />

        <div
          ref={heroContentRef}
          className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10 w-full will-change-transform"
        >
          <div className="max-w-4xl">
            <p className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#C49B66] mb-5">
              Sushant Golf City · Lucknow
            </p>

            {introDone ? (
              <SplitHeadline
                as="h1"
                immediate
                delay={0.05}
                segments={[
                  { text: 'Experience a New Dimension of' },
                  { text: 'Luxury.', italic: true, className: 'text-[#E5CFAF]' },
                ]}
                className="text-4xl sm:text-6xl lg:text-[78px] leading-[1.02] text-[#FAF6F1]"
              />
            ) : (
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[78px] leading-[1.02] font-normal text-[#FAF6F1] opacity-0">
                Experience a New Dimension of <span className="italic text-[#E5CFAF]">Luxury.</span>
              </h1>
            )}

            <div ref={heroSubCopyRef} className={introDone ? 'opacity-100' : 'opacity-0'}>
              <p className="mt-6 text-base sm:text-lg text-[#FAF6F1]/82 max-w-xl leading-relaxed">
                Contemporary architecture, serene courtyard lawns, fine dining, and restorative
                wellness inside six acres of five-star stillness in Lucknow.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="px-8 py-4 bg-[#E5CFAF] text-[#0B0907] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#FAF6F1] transition-colors whitespace-nowrap"
                >
                  Book a Stay
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('#hotel-introduction')}
                  className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#E5CFAF]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.22em] font-medium hover:bg-white/10 hover:border-[#E5CFAF] transition-colors whitespace-nowrap"
                >
                  Explore the Estate <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF6F1]/75">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Five-Star HRACC Certified Resort</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">162 Rooms, Suites & Villas</span>
              <span aria-hidden="true">·</span>
              <span>Sushant Golf City</span>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('#hotel-introduction')}
              aria-label="Scroll to Sanctuary Introduction"
              className="inline-flex items-center gap-2.5 text-[#E5CFAF] hover:text-white transition-colors self-start sm:self-auto tracking-[0.2em] uppercase text-[11px]"
            >
              <span>Scroll to Discover</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 2: BRIGHT IVORY SANCTUARY INTRODUCTION (LIGHT CONTRAST CHAPTER)
      ========================================================================= */}
      <section
        id="hotel-introduction"
        className="relative overflow-hidden py-24 sm:py-32 bg-[#FAF6F1] text-[#241811] border-b border-[#E4D8CA]"
      >
        <FingerprintMark
          variant={1}
          surface="cream"
          rotation={-12}
          className="absolute -left-24 top-10 w-64 h-80 sm:w-80 sm:h-[384px]"
        />
        <FingerprintMark
          variant={2}
          surface="cream"
          rotation={16}
          parallaxY={-20}
          className="absolute -right-20 -bottom-24 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#70421C] mb-4">
                Contemporary Five-Star Sanctuary
              </p>

              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'Where Contemporary' },
                  { text: 'Architecture', italic: true, className: 'text-[#70421C]' },
                  { text: 'Meets Stillness.' },
                ]}
                className="text-3xl sm:text-5xl lg:text-[54px] text-[#241811] leading-[1.08]"
              />

              <p className="mt-7 text-base text-[#685243] leading-relaxed max-w-xl">
                Nestled within six acres of serene landscaped grounds in Sushant Golf City, The
                Centrum reimagines urban resort living in Uttar Pradesh’s capital. Certified as a
                five-star property by the Ministry of Tourism, Government of India following HRACC
                recommendation, the estate pairs modern architectural calm with tranquil courtyards.
              </p>
              <p className="mt-4 text-base text-[#685243] leading-relaxed max-w-xl">
                Across 162 guest rooms, 30 handcrafted suites, and 10 private villas, guests
                encounter bespoke timber finishes, private balconies, four signature dining venues,
                and the restorative Elysium Wellness Centre.
              </p>

              <div
                data-stagger-group
                className="mt-10 pt-8 border-t border-[#E4D8CA] grid grid-cols-2 sm:grid-cols-4 gap-6"
              >
                <div data-stagger-item>
                  <div className="font-serif text-3xl text-[#241811] tabular-nums">6 Acres</div>
                  <div className="text-xs text-[#685243] mt-1">Landscaped Resort Estate</div>
                </div>
                <div data-stagger-item>
                  <div className="font-serif text-3xl text-[#241811] tabular-nums">162</div>
                  <div className="text-xs text-[#685243] mt-1">Rooms, Suites & Villas</div>
                </div>
                <div data-stagger-item>
                  <div className="font-serif text-3xl text-[#241811] tabular-nums">4</div>
                  <div className="text-xs text-[#685243] mt-1">Culinary Destinations</div>
                </div>
                <div data-stagger-item>
                  <div className="font-serif text-3xl text-[#241811]">5-Star</div>
                  <div className="text-xs text-[#685243] mt-1">Ministry of Tourism Certified</div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-7">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-medium text-[#241811] border-b border-[#241811] pb-1 hover:text-[#70421C] hover:border-[#70421C] transition-colors"
                >
                  Read Our Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={HOTEL_INFO.virtualTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#70421C] hover:text-[#241811] transition-colors"
                >
                  Official Virtual Tour <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClipRevealImage
                src="/assets/aistudio/images__18__2cfdfe8f.jpg"
                alt="Aerial view of The Centrum, Lucknow resort, lawns, and outdoor sports courts"
                objectPosition="object-[50%_25%]"
                revealDirection="center"
                parallax
                priority
                className="h-full min-h-[420px] lg:min-h-[600px] border border-[#E4D8CA]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 2.5: AMENITIES OVERVIEW
      ========================================================================= */}
      <section className="relative overflow-hidden py-20 sm:py-24 bg-[#F1EAE1] text-[#241811] border-b border-[#E4D8CA]">
        <FingerprintMark
          variant={3}
          surface="cream"
          rotation={-15}
          className="absolute -right-20 -top-16 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#E4D8CA]">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#70421C] mb-2">
                Hospitality Essentials
              </p>
              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'Hotel' },
                  { text: 'Amenities', italic: true, className: 'text-[#70421C]' },
                ]}
                className="text-4xl sm:text-5xl text-[#241811]"
              />
            </div>

            <Link
              to="/amenities"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-medium text-[#241811] border-b border-[#241811] pb-1 hover:text-[#70421C] hover:border-[#70421C] transition-colors self-start sm:self-auto"
            >
              View All Amenities <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            data-stagger-group
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
          >
            {FEATURED_AMENITIES.map((amenity) => {
              const Icon = amenity.icon;
              return (
                <div key={amenity.title} data-stagger-item className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    <Icon
                      className="w-7 h-7 text-[#70421C] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <h3 className="font-sans text-lg font-medium text-[#241811]">
                      {amenity.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#685243] leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 3: DEEP OBSIDIAN "THE COLLECTION" STAGGERED ROOM SHOWCASE
      ========================================================================= */}
      <section className="relative overflow-hidden py-24 sm:py-36 bg-[#0B0907] text-[#FAF6F1]">
        <FingerprintMark
          variant={9}
          surface="dark"
          rotation={-14}
          parallaxY={22}
          className="absolute -left-20 top-10 w-64 h-80 sm:w-80 sm:h-[384px]"
        />
        <FingerprintMark
          variant={4}
          surface="dark"
          rotation={14}
          className="absolute -right-24 top-20 w-72 h-[346px] sm:w-96 sm:h-[460px]"
        />
        <FingerprintMark
          variant={11}
          surface="dark"
          rotation={-12}
          parallaxY={-20}
          opacityClassName="opacity-[0.17]"
          className="hidden md:block absolute right-[8%] top-[24%] w-64 h-76 sm:w-76 sm:h-[360px]"
        />
        <FingerprintMark
          variant={5}
          surface="dark"
          rotation={-16}
          parallaxY={32}
          className="absolute -left-24 top-[42%] w-72 h-[346px] sm:w-96 sm:h-[460px]"
        />
        <FingerprintMark
          variant={10}
          surface="dark"
          rotation={16}
          parallaxY={-24}
          className="absolute -right-20 top-[58%] w-68 h-80 sm:w-84 sm:h-[404px]"
        />
        <FingerprintMark
          variant={12}
          surface="dark"
          rotation={12}
          parallaxY={24}
          opacityClassName="opacity-[0.17]"
          className="hidden sm:block absolute left-[6%] bottom-[16%] w-60 h-72 sm:w-76 sm:h-[360px]"
        />
        <FingerprintMark
          variant={6}
          surface="dark"
          rotation={12}
          parallaxY={-28}
          className="absolute -right-20 bottom-16 w-64 h-80 sm:w-80 sm:h-[384px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/10">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#C49B66] mb-4">
                Six Distinct Sanctuaries
              </p>
              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'The' },
                  { text: 'Collection', italic: true, className: 'text-[#E5CFAF]' },
                ]}
                className="text-5xl sm:text-7xl lg:text-[84px] leading-[0.98] text-[#FAF6F1]"
              />
            </div>

            <div className="lg:text-right max-w-md space-y-4">
              <p className="text-sm text-[#FAF6F1]/70 leading-relaxed">
                From calm balcony guestrooms to residential courtyard villas along private garden
                walkways, every space pairs warm timber texture with restorative proportion.
              </p>
              <Link
                to="/accommodation"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E5CFAF] hover:text-white border-b border-[#C49B66]/45 pb-1 transition-colors"
              >
                Compare All 6 Categories <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Alternating staggered asymmetric showcases matching the reference rhythm */}
          <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32">
            {ROOMS.map((room, idx) => {
              const isReversed = idx % 2 === 1;
              const numLabel = String(idx + 1).padStart(2, '0');

              return (
                <article
                  key={room.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                >
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Link
                      to={`/accommodation/${room.slug}`}
                      aria-label={`Explore ${room.name}`}
                      className="block group relative border border-[#C49B66]/20 hover:border-[#C49B66]/60 transition-colors"
                    >
                      <ClipRevealImage
                        src={room.image}
                        alt={`${room.name} at The Centrum, Lucknow`}
                        objectPosition={room.imageFocus}
                        parallax
                        revealDirection={isReversed ? 'center' : 'up'}
                        className="aspect-[16/10] w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  <div
                    data-collection-copy
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs tracking-[0.26em] uppercase text-[#C49B66] tabular-nums mb-4">
                      <span>{numLabel}</span>
                      <span className="w-8 h-px bg-[#C49B66]/45" aria-hidden="true" />
                      <span>{room.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.area}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-5xl text-[#FAF6F1] font-normal leading-tight">
                      <Link
                        to={`/accommodation/${room.slug}`}
                        className="hover:text-[#E5CFAF] transition-colors"
                      >
                        {room.name}
                      </Link>
                    </h3>

                    <p className="mt-3 font-serif italic text-lg text-[#E5CFAF]/85">
                      {room.tagline}
                    </p>

                    <p className="mt-4 text-sm text-[#FAF6F1]/72 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#FAF6F1]/65">
                      <span>{room.view}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.layoutType}</span>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/accommodation/${room.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#E5CFAF]/40 text-[#E5CFAF] text-xs uppercase tracking-[0.2em] hover:bg-[#E5CFAF] hover:text-[#0B0907] transition-colors whitespace-nowrap"
                      >
                        Explore Sanctuary <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking(room.name)}
                        className="px-6 py-3 bg-[#1F1711] border border-white/15 text-[#FAF6F1] text-xs uppercase tracking-[0.2em] hover:border-[#C49B66] hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
                      >
                        Check Availability
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 4: GSAP PINNED HORIZONTAL GALLERY
      ========================================================================= */}
      <PinnedExperienceGallery />

      {/* =========================================================================
          CHAPTER 5: BRIGHT IVORY "CULINARY POETRY" TRANSITION
      ========================================================================= */}
      <section className="relative overflow-hidden py-24 sm:py-32 bg-[#FAF6F1] text-[#241811] border-b border-[#E4D8CA]">
        <FingerprintMark
          variant={7}
          surface="cream"
          rotation={-14}
          className="absolute -right-24 top-10 w-64 h-80 sm:w-80 sm:h-[384px]"
        />
        <FingerprintMark
          variant={8}
          surface="cream"
          rotation={15}
          parallaxY={-22}
          className="absolute -left-20 bottom-10 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-[#E4D8CA]">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#70421C] mb-3">
                Four Signature Dining Worlds
              </p>
              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'Culinary' },
                  { text: 'Poetry', italic: true, className: 'text-[#70421C]' },
                ]}
                className="text-5xl sm:text-7xl lg:text-[78px] leading-[0.98] text-[#241811]"
              />
            </div>

            <div className="max-w-md space-y-4">
              <p className="text-sm text-[#685243] leading-relaxed">
                From royal slow-cooked Awadhi traditions at Dum and an all-day live kitchen at
                Plum to rooftop cocktails at Pendulum Bar and artisan patisserie craftsmanship at
                Aurum.
              </p>
              <Link
                to="/dining"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-medium text-[#241811] border-b border-[#241811] pb-1 hover:text-[#70421C] hover:border-[#70421C] transition-colors"
              >
                Explore All Venues <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {DINING_VENUES.map((venue, idx) => (
              <article
                key={venue.slug}
                className={`group flex flex-col justify-between bg-[#F1EAE1] border border-[#E4D8CA] hover:border-[#77553C]/50 transition-colors ${
                  idx % 2 === 1 ? 'md:mt-10' : ''
                }`}
              >
                <Link to={`/dining/${venue.slug}`} className="block overflow-hidden">
                  <ClipRevealImage
                    src={venue.image}
                    alt={`${venue.name} – ${venue.subtitle}`}
                    objectPosition={venue.imageFocus}
                    parallax
                    revealDirection={idx % 2 === 0 ? 'up' : 'center'}
                    className="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#70421C] uppercase tracking-[0.2em]">
                      <span>{venue.subtitle}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#685243] normal-case tracking-normal tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#70421C]" /> {venue.timings}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-[#241811] mt-2">
                      <Link
                        to={`/dining/${venue.slug}`}
                        className="group-hover:text-[#70421C] transition-colors"
                      >
                        {venue.name}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                      {venue.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E4D8CA] flex items-center justify-between">
                    <span className="text-xs text-[#685243]">{venue.cuisine}</span>
                    <Link
                      to={`/dining/${venue.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-medium text-[#241811] hover:text-[#70421C] transition-colors"
                    >
                      View Venue <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 6: DARK CELEBRATIONS PARALLAX & SUBTLE 3D SANCTUARY CREST
      ========================================================================= */}
      <section className="relative py-28 sm:py-36 bg-[#0B0907] text-[#FAF6F1] overflow-hidden">
        <img
          ref={celebrationBgRef}
          src={IMAGES.weddingLawn}
          alt="The Forum Lawn and wedding venue at The Centrum, Lucknow"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover object-center opacity-35 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0907] via-[#0B0907]/85 to-[#0B0907]/60"
        />

        <FingerprintMark
          variant={9}
          surface="dark"
          rotation={16}
          parallaxY={20}
          className="absolute -left-16 top-10 w-56 h-72 sm:w-72 sm:h-[346px] z-[2]"
        />
        <FingerprintMark
          variant={2}
          surface="dark"
          rotation={-15}
          className="absolute -left-20 bottom-14 w-64 h-80 sm:w-80 sm:h-[384px] z-[2]"
        />
        <FingerprintMark
          variant={6}
          surface="dark"
          rotation={18}
          parallaxY={-24}
          className="absolute -right-20 top-16 w-64 h-80 sm:w-80 sm:h-[384px] z-[2]"
        />
        <FingerprintMark
          variant={12}
          surface="dark"
          rotation={-12}
          parallaxY={18}
          className="absolute -right-16 -bottom-10 w-60 h-72 sm:w-76 sm:h-[360px] z-[2]"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C49B66] mb-4">
                Celebrations & Conferences
              </p>
              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'Weddings, Lawn Receptions &' },
                  { text: 'Executive Gatherings', italic: true, className: 'text-[#E5CFAF]' },
                ]}
                className="text-3xl sm:text-5xl lg:text-[52px] leading-[1.08] text-[#FAF6F1]"
              />
              <p className="mt-6 text-base text-[#FAF6F1]/78 max-w-xl leading-relaxed">
                From intimate pre-wedding ceremonies and starlit poolside receptions on landscaped
                lawns to sunlit indoor banquet halls opening directly onto lush greens, every
                occasion unfolds with dedicated hospitality.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/weddings-celebrations"
                  className="px-7 py-3.5 bg-[#E5CFAF] text-[#0B0907] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FAF6F1] transition-colors"
                >
                  Plan Your Event
                </Link>
                <Link
                  to="/meetings-events"
                  className="px-7 py-3.5 border border-[#E5CFAF]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/10 transition-colors"
                >
                  Corporate Meetings
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <ClipRevealImage
                src="/assets/aistudio/images__20__16ea2f10.jpg"
                alt="Sunlit indoor wedding banquet ballroom overlooking lush green lawns at The Centrum, Lucknow"
                parallax
                revealDirection="center"
                className="aspect-[16/10] w-full border border-[#C49B66]/25"
              />
              <div className="grid grid-cols-2 gap-4">
                <ClipRevealImage
                  src={IMAGES.weddingLawn}
                  alt="Expansive landscaped outdoor wedding lawn setting at The Centrum, Lucknow"
                  parallax
                  revealDirection="up"
                  delay={0.08}
                  className="aspect-[16/10] border border-[#C49B66]/25"
                />
                <ClipRevealImage
                  src={IMAGES.weddingGallery1}
                  alt="Curated floral reception setup and outdoor celebration venue at The Centrum, Lucknow"
                  parallax
                  revealDirection="up"
                  delay={0.14}
                  className="aspect-[16/10] border border-[#C49B66]/25"
                />
              </div>
            </div>
          </div>

          {/* Overlapping Elysium Wellness & Active Leisure band */}
          <div className="mt-24 pt-16 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <ClipRevealImage
                src={IMAGES.elysiumSpa}
                alt="Elysium Wellness Centre serene limestone and water reflection sanctuary"
                parallax
                revealDirection="left"
                className="aspect-[16/10] border border-[#C49B66]/20"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C49B66] mb-3">
                Wellness & Active Leisure
              </p>
              <h3 className="font-serif text-3xl sm:text-5xl text-[#FAF6F1] leading-[1.12]">
                Elysium Wellness Centre &{' '}
                <span className="italic text-[#E5CFAF]">Recreation</span>
              </h3>
              <p className="mt-5 text-sm sm:text-base text-[#FAF6F1]/75 leading-relaxed">
                Designed as a sanctuary within a sanctuary, Elysium invites guests to slow their
                pace through spa therapies, salon grooming, guided yoga, a modern fitness studio,
                and laps across our semi-Olympic swimming pool.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-y-3.5 gap-x-6 py-5 border-y border-white/10 text-sm text-[#FAF6F1]/85">
                <div>Elysium Spa & Salon</div>
                <div>Semi-Olympic Pool</div>
                <div>Fitness & Yoga Studios</div>
                <div>Squash & Billiards</div>
                <div>Table Tennis Arena</div>
                <div>Outdoor Tennis & Basketball</div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/wellness"
                  className="px-6 py-3 bg-[#E5CFAF] text-[#0B0907] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
                >
                  Explore Elysium
                </Link>
                <Link
                  to="/amenities"
                  className="px-6 py-3 border border-[#E5CFAF]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/10 transition-colors"
                >
                  View All Amenities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 7: VERIFIED TESTIMONIALS & LUCKNOW CONNECTIVITY
      ========================================================================= */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#F1EAE1] text-[#241811] border-b border-[#E4D8CA]">
        <FingerprintMark
          variant={4}
          surface="cream"
          rotation={-12}
          className="absolute -right-20 -top-12 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] tracking-[0.26em] uppercase text-[#70421C] mb-2">
                You Said About Us · Unique Moments
              </p>
              <SplitHeadline
                as="h2"
                segments={[
                  { text: 'Memorable Stays &' },
                  { text: 'Celebrations', italic: true, className: 'text-[#70421C]' },
                ]}
                className="text-3xl sm:text-5xl text-[#241811]"
              />
            </div>
            <p className="text-xs text-[#685243] max-w-sm leading-relaxed">
              Share your experience using{' '}
              <span className="font-medium text-[#241811]">{HOTEL_INFO.social.hashtag}</span> and tag{' '}
              <span className="font-medium text-[#241811]">{HOTEL_INFO.social.handle}</span>.
            </p>
          </div>

          <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {WEDDING_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                data-stagger-item
                className="bg-[#FAF6F1] border border-[#E4D8CA] p-7 h-full flex flex-col justify-between hover:border-[#77553C]/50 transition-colors"
              >
                <p className="text-sm text-[#241811] leading-relaxed italic">“{item.quote}”</p>
                <footer className="mt-6 pt-4 border-t border-[#E4D8CA]">
                  <div className="font-serif text-xl text-[#241811]">{item.author}</div>
                  <div className="text-xs uppercase tracking-wider text-[#70421C] mt-0.5">
                    {item.occasion}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Connectivity */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF6F1] text-[#241811]">
        <FingerprintMark
          variant={5}
          surface="cream"
          rotation={-10}
          className="absolute -left-24 bottom-8 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.26em] uppercase text-[#70421C] mb-2">
                  Location & Connectivity
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#241811]">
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
            </div>

            <div className="lg:col-span-7">
              <div
                data-stagger-group
                className="bg-white border border-[#E4D8CA] divide-y divide-[#E4D8CA]"
              >
                {LUCKNOW_LANDMARKS.slice(0, 7).map((place) => (
                  <div
                    key={place.name}
                    data-stagger-item
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF6F1]/70 transition-colors"
                  >
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-[#70421C]">
                        {place.category}
                      </div>
                      <h3 className="font-serif text-xl text-[#241811]">{place.name}</h3>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-sm font-medium text-[#241811] tabular-nums">
                        {place.approxTime}
                      </div>
                      <p className="text-xs text-[#685243] max-w-xs">{place.approximateNote}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Direct Booking Invitation */}
      <section className="relative overflow-hidden py-24 sm:py-28 bg-[#0B0907] text-[#FAF6F1] border-t border-[#C49B66]/20">
        <FingerprintMark
          variant={1}
          surface="dark"
          rotation={-14}
          className="absolute -left-20 top-8 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <FingerprintMark
          variant={3}
          surface="dark"
          rotation={16}
          parallaxY={18}
          className="absolute -right-16 top-6 w-56 h-68 sm:w-72 sm:h-[346px]"
        />
        <FingerprintMark
          variant={11}
          surface="dark"
          rotation={-16}
          parallaxY={-16}
          opacityClassName="opacity-[0.17]"
          className="hidden sm:block absolute left-[8%] -bottom-16 w-56 h-68 sm:w-68 sm:h-80"
        />
        <FingerprintMark
          variant={7}
          surface="dark"
          rotation={14}
          parallaxY={-18}
          className="absolute -right-20 -bottom-12 w-60 h-72 sm:w-72 sm:h-[346px]"
        />
        <div className="relative z-10 max-w-[1140px] mx-auto px-6 sm:px-10 text-center">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#C49B66] mb-3">
            Reservations & Direct Benefits
          </p>
          <SplitHeadline
            as="h2"
            segments={[
              { text: 'Your Next Extraordinary' },
              { text: 'Stay', italic: true, className: 'text-[#E5CFAF]' },
              { text: 'Begins Here.' },
            ]}
            className="text-3xl sm:text-5xl lg:text-6xl text-[#FAF6F1]"
          />
          <p className="mt-5 text-base text-[#FAF6F1]/75 max-w-xl mx-auto leading-relaxed">
            Book direct for the best available rates, exclusive direct privileges, and zero hidden
            booking fees. Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}.
          </p>

          <div
            data-stagger-group
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 text-left"
          >
            {HOTEL_INFO.directBookingBenefits.map((benefit) => (
              <div
                key={benefit.title}
                data-stagger-item
                className="bg-[#14100C] border border-[#C49B66]/20 p-6 hover:border-[#C49B66]/50 transition-colors"
              >
                <div className="font-serif text-2xl text-[#E5CFAF]">{benefit.title}</div>
                <p className="mt-2 text-xs text-[#FAF6F1]/72 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openBooking()}
              className="px-8 py-4 bg-[#E5CFAF] text-[#0B0907] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FAF6F1] transition-colors"
            >
              Book Your Stay
            </button>
            <Link
              to="/contact-us"
              className="px-8 py-4 border border-[#E5CFAF]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/10 transition-colors"
            >
              Contact the Hotel
            </Link>
            <a
              href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
              className="inline-flex items-center gap-2 px-6 py-4 text-xs uppercase tracking-[0.18em] font-medium text-[#E5CFAF] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> Call {HOTEL_INFO.contact.reservationMobile}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
