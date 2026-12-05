import React, { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, IMAGES, LUCKNOW_LANDMARKS, TRAVEL_STORIES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

const GUIDE_CATEGORIES = [
  'All',
  'Culture and Heritage',
  'Shopping',
  'Sports and Events',
  'Transit & Healthcare',
] as const;

export const TravelGuidePage: React.FC = () => {
  useDocumentMeta({
    title: 'Lucknow Travel Guide – Nearby Attractions | The Centrum, Lucknow',
    description:
      'Explore Lucknow from The Centrum in Sushant Golf City: Lulu Hypermarket, Ekana Stadium, Medanta Hospital, Ambedkar Park, Airport, and Awadhi heritage.',
  });

  const [category, setCategory] = useState<(typeof GUIDE_CATEGORIES)[number]>('All');

  const filteredLandmarks =
    category === 'All'
      ? LUCKNOW_LANDMARKS
      : LUCKNOW_LANDMARKS.filter((l) => l.category === category);

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Destination Guide"
        title="Discover Lucknow from Sushant Golf City"
        description="Where storied Awadhi monuments, Chikankari ateliers, and legendary kitchens meet New Lucknow’s modern shopping, sports, and medical corridors."
        breadcrumb={[{ label: 'Travel Guide' }]}
      />

      {/* City Introduction */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.dumDining}
              alt="Awadhi hospitality and dining at Dum, The Centrum Lucknow"
              className="aspect-[4/3] border border-[#E4D8CA]"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              The City of Tehzeeb
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Heritage & Modernity Connected
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              Situated along Amar Shaheed Path in Sushant Golf City, The Centrum places guests
              within smooth reach of modern hubs such as Lulu Hypermarket, Ekana Cricket Stadium,
              and Medanta Hospital, while opening straightforward routes toward Gomti Nagar,
              Hazratganj, and the monumental heritage of Old Lucknow.
            </p>
            <p className="text-xs text-[#70421C]">
              Note: Any travel durations between the property and city landmarks are approximate and
              subject to prevailing local traffic conditions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter & Landmarks */}
      <section className="py-16 sm:py-24 bg-[#F1EAE1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {GUIDE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#341F12] text-[#FAF6F1]'
                    : 'bg-[#FAF6F1] text-[#241811] border border-[#E4D8CA] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredLandmarks.map((place, idx) => (
              <Reveal key={place.name} delay={idx * 0.04}>
                <TiltCard className="bg-[#FAF6F1] border border-[#E4D8CA] p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#70421C] mb-2">
                      <span>{place.category}</span>
                      <span className="font-medium text-[#341F12] tabular-nums">
                        {place.approxTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#341F12]">{place.name}</h3>
                    <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                      {place.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E4D8CA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs text-[#685243]">{place.approximateNote}</span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${place.mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-medium text-[#341F12] hover:text-[#70421C] whitespace-nowrap"
                    >
                      Directions <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Cultural & Regional Excursions */}
          <div className="mt-16 pt-14 border-t border-[#E4D8CA]">
            <div className="mb-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Lucknow & Beyond
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">
                Heritage, Culinary Trails & Weekend Getaways
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {TRAVEL_STORIES.map((story) => (
                <div key={story.title} className="bg-[#FAF6F1] border border-[#E4D8CA] p-7">
                  <div className="text-[11px] uppercase tracking-widest text-[#70421C] mb-2">
                    {story.category}
                  </div>
                  <h3 className="font-serif text-2xl text-[#341F12]">{story.title}</h3>
                  <p className="mt-3 text-sm text-[#685243] leading-relaxed">{story.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="py-16 bg-[#FAF6F1] border-t border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Sushant Golf City Map
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">Property Surroundings</h2>
            </div>
            <a
              href={HOTEL_INFO.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.16em] hover:bg-[#1F1108] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" /> Open in Google Maps
            </a>
          </div>
          <div className="border border-[#E4D8CA] bg-[#F1EAE1] h-[380px] overflow-hidden">
            <iframe
              title="The Centrum Sushant Golf City Lucknow Location Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.9600%2C26.7650%2C81.0350%2C26.8150&layer=mapnik"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
