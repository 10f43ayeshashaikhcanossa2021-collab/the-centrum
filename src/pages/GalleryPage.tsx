import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GALLERY_ITEMS } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { LightboxModal } from '../components/LightboxModal';

const GALLERY_FILTERS = [
  'All',
  'Hotel Architecture',
  'Rooms',
  'Suites',
  'Villas',
  'Dining',
  'Spa & Wellness',
  'Swimming Pool',
  'Sports & Recreation',
  'Weddings & Events',
  'Surroundings',
] as const;

export const GalleryPage: React.FC = () => {
  useDocumentMeta({
    title: 'Gallery – The Centrum, Lucknow',
    description:
      'Explore photography of The Centrum, Lucknow across architecture, rooms, suites, villas, dining rooms, Elysium spa, pool, sports facilities, and wedding lawns.',
  });

  const [activeFilter, setActiveFilter] = useState<(typeof GALLERY_FILTERS)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Visual Anthology
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            Property & Hospitality Gallery
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            Explore spaces across The Centrum in Sushant Golf City—from contemporary rooms and
            villas to Awadhi dining, Elysium wellness, and outdoor celebration lawns.
          </p>
        </div>
      </section>

      <section className="bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 py-4 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-2 text-xs uppercase tracking-[0.14em] font-medium transition-colors whitespace-nowrap ${
                activeFilter === cat
                  ? 'bg-[#341F12] text-[#FAF6F1]'
                  : 'bg-[#FAF6F1] text-[#241811] border border-[#E4D8CA] hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative text-left bg-white border border-[#E4D8CA] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#341F12] ${
                  activeFilter === 'All' ? item.aspectClass : 'aspect-[4/3]'
                }`}
              >
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.imageFocus}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F1108]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute top-3 right-3 p-2 bg-[#341F12]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-[#FAF6F1] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-[11px] uppercase tracking-widest text-[#D5B596]">
                    {item.category}
                  </div>
                  <div className="font-serif text-xl mt-0.5">{item.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % filteredItems.length
          )
        }
      />
    </div>
  );
};
