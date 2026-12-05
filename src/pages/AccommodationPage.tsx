import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, ROOMS } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { useBooking } from '../layouts/MainLayout';

type FilterTab = 'All' | 'Rooms' | 'Suites' | 'Villas';

export const AccommodationPage: React.FC = () => {
  useDocumentMeta({
    title: 'Accommodation – Rooms, Suites & Villas | The Centrum, Lucknow',
    description:
      'Explore all six accommodation categories at The Centrum, Lucknow: Deluxe Room, Premium Room, Executive Suite, Junior Suite, The Centrum Suite, and The Centrum Villas.',
  });

  const { openBooking } = useBooking();
  const [filter, setFilter] = useState<FilterTab>('All');
  const [showComparison, setShowComparison] = useState(true);

  const filteredRooms =
    filter === 'All' ? ROOMS : ROOMS.filter((room) => room.category === filter);

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="162 Guest Sanctuaries"
        title="Rooms, Suites & Private Villas"
        description={`${HOTEL_INFO.villaAndSuiteNote} Standard check-in ${HOTEL_INFO.checkInTime} · check-out ${HOTEL_INFO.checkOutTime}.`}
        breadcrumb={[{ label: 'Accommodation' }]}
      />

      {/* Filter Toolbar */}
      <section className="bg-[#F1EAE1] border-b border-[#E4D8CA] sticky top-16 sm:top-20 z-20">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="Room categories">
            {(['All', 'Rooms', 'Suites', 'Villas'] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors whitespace-nowrap ${
                  filter === tab
                    ? 'bg-[#341F12] text-[#FAF6F1]'
                    : 'bg-[#FAF6F1] text-[#241811] border border-[#E4D8CA] hover:bg-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowComparison(!showComparison)}
              className="text-xs uppercase tracking-[0.16em] text-[#341F12] font-medium underline underline-offset-4 hover:text-[#70421C]"
            >
              {showComparison ? 'Hide Comparison Table' : 'Compare Categories'}
            </button>
            <a
              href={HOTEL_INFO.bookingEngineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#70421C] font-medium hover:text-[#341F12]"
            >
              Check Live Rates <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Room Catalogue Grid */}
      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room, idx) => (
              <Reveal key={room.slug} delay={idx * 0.05}>
                <TiltCard className="bg-white border border-[#E4D8CA] flex flex-col h-full group">
                  <div className="aspect-[4/3] overflow-hidden">
                    <EditorialImage
                      src={room.image}
                      alt={`${room.name} at The Centrum, Lucknow`}
                      objectPosition={room.imageFocus}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                      priority={idx < 3}
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#685243] mb-2 tabular-nums">
                        <span>{room.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{room.area}</span>
                        <span aria-hidden="true">·</span>
                        <span>{room.view}</span>
                      </div>
                      <h2 className="font-serif text-3xl text-[#341F12]">{room.name}</h2>
                      <p className="mt-1 text-[11px] uppercase tracking-wider text-[#70421C]">
                        {room.occupancy}
                      </p>
                      <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                        {room.description}
                      </p>
                      <ul className="mt-5 pt-4 border-t border-[#E4D8CA] grid grid-cols-2 gap-2 text-xs text-[#241811]">
                        {room.amenities.slice(0, 4).map((amenity) => (
                          <li key={amenity} className="truncate">
                            · {amenity}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E4D8CA] space-y-3">
                      <div className="text-xs text-[#70421C] font-medium">
                        Book direct for best rates & zero hidden fees
                      </div>
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/accommodation/${room.slug}`}
                          className="flex-1 text-center py-2.5 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#341F12] hover:text-[#FAF6F1] transition-colors"
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => openBooking(room.name)}
                          className="flex-1 text-center py-2.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#1F1108] transition-colors"
                        >
                          Book Enquiry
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

      {/* Room Comparison Matrix */}
      {showComparison && (
        <section className="py-16 sm:py-24 bg-[#F1EAE1] border-t border-[#E4D8CA]">
          <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
            <Reveal className="mb-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Side-by-Side Comparison
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                Accommodation Specifications
              </h2>
            </Reveal>

            <div className="overflow-x-auto bg-[#FAF6F1] border border-[#E4D8CA]">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-[#E4D8CA] bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-medium">Category</th>
                    <th className="py-4 px-5 font-medium">Area</th>
                    <th className="py-4 px-5 font-medium">Standard Occupancy</th>
                    <th className="py-4 px-5 font-medium">Layout & Outlook</th>
                    <th className="py-4 px-5 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D8CA] text-sm">
                  {ROOMS.map((room) => (
                    <tr key={room.slug} className="hover:bg-[#F1EAE1]/50 transition-colors">
                      <td className="py-4 px-5 font-serif text-lg text-[#341F12]">{room.name}</td>
                      <td className="py-4 px-5 tabular-nums text-[#241811]">{room.area}</td>
                      <td className="py-4 px-5 text-xs text-[#685243]">{room.occupancy}</td>
                      <td className="py-4 px-5 text-[#685243]">
                        {room.layoutType} · <span className="text-[#341F12]">{room.view}</span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <Link
                          to={`/accommodation/${room.slug}`}
                          className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-medium text-[#341F12] hover:text-[#70421C]"
                        >
                          Explore <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOTEL_INFO.directBookingBenefits.map((b) => (
                <div key={b.title} className="bg-[#FAF6F1] border border-[#E4D8CA] p-5">
                  <div className="font-serif text-xl text-[#341F12]">{b.title}</div>
                  <p className="mt-1 text-xs text-[#685243]">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
