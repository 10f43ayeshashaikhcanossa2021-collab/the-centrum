import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Waves,
  Sparkles,
  Sun,
  Dumbbell,
  Activity,
  CircleDot,
  Trophy,
  Award,
  Heart,
  Wifi,
  Clock,
  Zap,
  Utensils,
  ArrowRight,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AMENITIES, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

const CATEGORIES = [
  'All',
  'Relaxation',
  'Fitness and Sports',
  'Family Experiences',
  'Guest Convenience',
  'Dining',
] as const;

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Waves,
  Sparkles,
  Sun,
  Dumbbell,
  Activity,
  CircleDot,
  Trophy,
  Award,
  Heart,
  Wifi,
  Clock,
  Zap,
  Utensils,
};

export const AmenitiesPage: React.FC = () => {
  useDocumentMeta({
    title: 'Amenities & Recreation – The Centrum, Lucknow',
    description:
      'Explore five-star resort amenities at The Centrum, Lucknow: semi-Olympic pool, fitness centre, Elysium Spa, yoga, squash, billiards, tennis, EV charging, and Wi-Fi.',
  });

  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const visibleAmenities =
    selectedCategory === 'All'
      ? AMENITIES
      : AMENITIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Resort Facilities"
        title="Amenities & Recreation"
        description="Every stay is supported by leisure, athletic, culinary, and convenience amenities across the Sushant Golf City grounds."
        breadcrumb={[{ label: 'Amenities' }]}
      />

      {/* Feature Highlight: Semi-Olympic Pool */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.poolView}
              alt="Semi-Olympic outdoor swimming pool at The Centrum, Lucknow"
              className="aspect-[16/10] border border-[#E4D8CA]"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              Poolside Centrepiece
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Semi-Olympic Swimming Pool & Landscaped Decks
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              Anchored at the heart of the courtyard, the semi-Olympic pool offers an expansive
              setting for morning lap swimming, afternoon poolside calm, and evening twilight
              gatherings—alongside a dedicated small kids’ pool for younger guests.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#341F12] hover:text-[#70421C] transition-colors"
            >
              Confirm Facility Timings <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Sticky Category Filter */}
      <section className="bg-[#F1EAE1] border-b border-[#E4D8CA] sticky top-16 sm:top-20 z-20">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 py-4 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-[#341F12] text-[#FAF6F1]'
                  : 'bg-[#FAF6F1] text-[#241811] border border-[#E4D8CA] hover:bg-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleAmenities.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            return (
              <Reveal key={item.id} delay={idx * 0.03}>
                <TiltCard className="bg-white border border-[#E4D8CA] h-full flex flex-col justify-between overflow-hidden group">
                  {item.image && (
                    <div className="overflow-hidden aspect-[16/10] border-b border-[#E4D8CA]">
                      <EditorialImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[11px] uppercase tracking-widest text-[#70421C]">
                          {item.category}
                        </span>
                        <Icon className="w-5 h-5 text-[#341F12]" />
                      </div>
                      <h3 className="font-serif text-2xl text-[#341F12]">{item.name}</h3>
                      <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    {(item.hours || item.note) && (
                      <div className="mt-5 pt-3 border-t border-[#E4D8CA] space-y-1 text-xs">
                        {item.hours && (
                          <div className="font-medium text-[#341F12] tabular-nums">{item.hours}</div>
                        )}
                        {item.note && <p className="text-[#70421C]">{item.note}</p>}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
