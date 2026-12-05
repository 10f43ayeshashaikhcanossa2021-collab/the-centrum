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
import { Reveal } from '../components/Reveal';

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
    <div className="pt-20">
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Resort Facilities
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            Amenities & Recreation
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            Every stay is supported by leisure, athletic, culinary, and convenience amenities
            across the Sushant Golf City grounds.
          </p>
        </div>
      </section>

      {/* Feature Highlight: Semi-Olympic Pool */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.poolView}
              alt="Semi-Olympic outdoor swimming pool at The Centrum, Lucknow"
              className="aspect-[16/10] border border-[#E4D8CA]"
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
              gatherings.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#341F12] hover:text-[#70421C]"
            >
              Confirm Facility Timings <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-[#F1EAE1] border-b border-[#E4D8CA]">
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
                <div className="bg-white border border-[#E4D8CA] h-full flex flex-col justify-between overflow-hidden">
                  {item.image && (
                    <EditorialImage
                      src={item.image}
                      alt={item.name}
                      className="aspect-[16/10] border-b border-[#E4D8CA]"
                    />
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
                    {item.note && (
                      <p className="mt-5 pt-3 border-t border-[#E4D8CA] text-xs text-[#70421C]">
                        {item.note}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
};
