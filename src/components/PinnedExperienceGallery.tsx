import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import { SplitHeadline } from './SplitHeadline';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalChapter {
  index: string;
  tag: string;
  title: string;
  italicWord?: string;
  description: string;
  image: string;
  to: string;
  cta: string;
}

const EXPERIENCE_CHAPTERS: HorizontalChapter[] = [
  {
    index: '01',
    tag: 'Architecture & Grounds',
    title: 'Six Acres of Resort',
    italicWord: 'Stillness',
    description:
      'Set in Sushant Golf City, Lucknow, manicured courtyards and landscaped avenues establish unhurried spatial calm.',
    image: IMAGES.exteriorView,
    to: '/about-us',
    cta: 'Our Architecture',
  },
  {
    index: '02',
    tag: 'Poolside & Leisure',
    title: 'Semi-Olympic Poolside',
    italicWord: 'Serenity',
    description:
      'An expansive outdoor pool framed by sun decks and garden lawns designed for morning laps and languid afternoons.',
    image: IMAGES.poolView,
    to: '/amenities',
    cta: 'Explore Amenities',
  },
  {
    index: '03',
    tag: 'Elysium Sanctuary',
    title: 'Holistic Wellness &',
    italicWord: 'Mindfulness',
    description:
      'Restorative spa therapies, salon grooming, sun-filled fitness studio, and dedicated yoga practice under one roof.',
    image: IMAGES.elysiumSpa,
    to: '/wellness',
    cta: 'Visit Elysium',
  },
  {
    index: '04',
    tag: 'Private Villas & Suites',
    title: 'Handcrafted Private',
    italicWord: 'Residences',
    description:
      'From 26.3 m² Deluxe Rooms to 67 m² Centrum Villas along a residential courtyard pathway with private balconies.',
    image: IMAGES.centrumVilla,
    to: '/accommodation',
    cta: 'View All Suites',
  },
  {
    index: '05',
    tag: 'Skyline & Heritage',
    title: 'Awadhi Heritage &',
    italicWord: 'Cocktails',
    description:
      'Savour Dum Pukht traditions at Dum, panoramic sundowners at Pendulum Bar, all-day dining at Plum, and brews at Aurum.',
    image: IMAGES.pendulumBar,
    to: '/dining',
    cta: 'Dining Worlds',
  },
  {
    index: '06',
    tag: 'Celebrations & Sports',
    title: 'Starlit Lawns &',
    italicWord: 'Gatherings',
    description:
      'Grand wedding lawns, indoor ballrooms, plus squash, billiards, tennis, and basketball courts across the estate.',
    image: IMAGES.weddingLawn,
    to: '/weddings-celebrations',
    cta: 'Plan an Event',
  },
];

export const PinnedExperienceGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 1.05,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              end: () => `+=${getDistance() + 260}`,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${self.progress})`;
                }
                const nextIndex = Math.min(
                  EXPERIENCE_CHAPTERS.length,
                  Math.max(1, Math.round(self.progress * (EXPERIENCE_CHAPTERS.length - 1)) + 1)
                );
                setActiveSlide(nextIndex);
              },
            },
          });
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Curated Hotel Experiences Horizontal Showcase"
      className="relative bg-[#0B0907] text-[#FAF6F1] border-y border-[#C49B66]/15 overflow-hidden py-16 lg:py-0 lg:h-screen lg:flex lg:flex-col lg:justify-between"
    >
      {/* Top editorial bar */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shrink-0">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C49B66] mb-2">
            The Centrum Journey
          </p>
          <SplitHeadline
            as="h2"
            segments={[
              { text: 'Curated' },
              { text: 'Experiences', italic: true, className: 'text-[#E5CFAF]' },
            ]}
            className="text-3xl sm:text-5xl text-[#FAF6F1] leading-none"
          />
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#FAF6F1]/60 tabular-nums">
            <span className="text-[#E5CFAF]">0{activeSlide}</span>
            <span className="w-8 h-px bg-[#C49B66]/40" />
            <span>0{EXPERIENCE_CHAPTERS.length}</span>
          </div>
          <p className="text-xs text-[#FAF6F1]/60 max-w-xs hidden md:block">
            Scroll gently to glide through architecture, wellness, dining, and celebration grounds.
          </p>
        </div>
      </div>

      {/* Horizontal pinned track on desktop, smooth scroll strip on mobile/tablet */}
      <div className="mt-10 lg:mt-0 lg:flex-1 lg:flex lg:items-center overflow-x-auto lg:overflow-visible px-6 sm:px-10 lg:px-10 pb-4 lg:pb-0">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 lg:gap-10 w-max pr-10 lg:pr-24 will-change-transform"
        >
          {EXPERIENCE_CHAPTERS.map((item) => (
            <article
              key={item.index}
              className="group relative w-[82vw] sm:w-[440px] lg:w-[540px] shrink-0 bg-[#14100C] border border-[#C49B66]/20 hover:border-[#C49B66]/55 transition-colors flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1A1410]">
                <img
                  src={item.image}
                  alt={`${item.title} ${item.italicWord ?? ''}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-transparent to-black/20"
                />
                <span className="absolute top-4 left-4 text-xs tracking-[0.26em] uppercase text-[#E5CFAF] tabular-nums">
                  {item.index}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#C49B66]">
                    {item.tag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#FAF6F1] leading-snug">
                    {item.title}{' '}
                    {item.italicWord && (
                      <span className="italic text-[#E5CFAF]">{item.italicWord}</span>
                    )}
                  </h3>
                  <p className="mt-3 text-sm text-[#FAF6F1]/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E5CFAF] hover:text-white transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom progress indicator (desktop pinned state) */}
      <div className="hidden lg:block max-w-[1440px] w-full mx-auto px-10 pb-10 shrink-0">
        <div className="h-[1px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full bg-gradient-to-r from-[#C49B66] to-[#E5CFAF] origin-left"
          />
        </div>
      </div>
    </section>
  );
};
