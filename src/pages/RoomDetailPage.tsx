import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Maximize2, Phone } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, ROOMS } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';
import { LightboxModal } from '../components/LightboxModal';
import { useBooking } from '../layouts/MainLayout';

export const RoomDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const room = ROOMS.find((r) => r.slug === slug) || ROOMS[0];
  const { openBooking } = useBooking();
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [slug]);

  useDocumentMeta({
    title: `${room.name} (${room.area}) – The Centrum, Lucknow`,
    description: `${room.name} at The Centrum, Lucknow (${room.area}). ${room.description}`,
  });

  const similarRooms = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 3);
  const roomGallery = room.gallery.map((imgUrl, idx) => ({
    id: `${room.slug}-${idx}`,
    title: `${room.name} — View ${idx + 1}`,
    category: room.category as 'Rooms' | 'Suites' | 'Villas',
    caption: `${room.area} · ${room.layoutType}`,
    image: imgUrl,
    imageFocus: room.imageFocus,
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  }));

  const activeImage = roomGallery[activePhotoIndex]?.image || room.image;

  return (
    <div className="pt-16 sm:pt-20">
      <section className="py-12 sm:py-16 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Link
            to="/accommodation"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#685243] hover:text-[#341F12] mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Accommodations
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#70421C] uppercase tracking-[0.2em] mb-2 tabular-nums">
                <span>{room.category}</span>
                <span aria-hidden="true">·</span>
                <span>{room.area}</span>
                <span aria-hidden="true">·</span>
                <span>{room.view}</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#341F12]">{room.name}</h1>
              <p className="mt-3 text-base sm:text-lg text-[#685243] max-w-2xl">
                {room.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBooking(room.name)}
                className="px-7 py-3.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Send Booking Enquiry
              </button>
              <a
                href={HOTEL_INFO.bookingEngineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
              >
                Check Live Rates <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="relative group">
              <EditorialImage
                src={activeImage}
                alt={`${room.name} interior perspective`}
                objectPosition={room.imageFocus}
                className="aspect-[4/3] border border-[#E4D8CA]"
                priority
              />
              <button
                type="button"
                onClick={() => setLightboxIdx(activePhotoIndex)}
                aria-label="Open full-screen photo gallery"
                className="absolute top-4 right-4 p-2.5 bg-[#341F12]/85 text-[#FAF6F1] hover:bg-[#341F12] transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {roomGallery.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {roomGallery.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View ${thumb.title}`}
                    className={`border overflow-hidden group text-left transition-colors ${
                      activePhotoIndex === idx
                        ? 'border-[#341F12] ring-1 ring-[#341F12]'
                        : 'border-[#E4D8CA] hover:border-[#70421C]'
                    }`}
                  >
                    <EditorialImage
                      src={thumb.image}
                      alt={thumb.title}
                      className="aspect-[4/3]"
                      imgClassName="transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <Reveal className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div>
              <h2 className="font-serif text-3xl text-[#341F12]">Room Overview</h2>
              <p className="mt-4 text-base text-[#685243] leading-relaxed">{room.description}</p>
              <p className="mt-4 text-sm text-[#685243] leading-relaxed">{room.extendedOverview}</p>
            </div>

            <div className="bg-white border border-[#E4D8CA] divide-y divide-[#E4D8CA]">
              <div className="px-5 py-3.5 flex justify-between text-sm gap-4">
                <span className="text-[#685243]">Verified Floor Area</span>
                <span className="font-medium text-[#341F12] tabular-nums">{room.area}</span>
              </div>
              <div className="px-5 py-3.5 flex justify-between text-sm gap-4">
                <span className="text-[#685243]">Standard Occupancy</span>
                <span className="font-medium text-[#341F12] text-right">{room.occupancy}</span>
              </div>
              <div className="px-5 py-3.5 flex justify-between text-sm gap-4">
                <span className="text-[#685243]">Configuration</span>
                <span className="font-medium text-[#341F12] text-right">{room.layoutType}</span>
              </div>
              <div className="px-5 py-3.5 flex justify-between text-sm gap-4">
                <span className="text-[#685243]">Outlook</span>
                <span className="font-medium text-[#341F12]">{room.view}</span>
              </div>
              <div className="px-5 py-3.5 flex justify-between text-sm gap-4">
                <span className="text-[#685243]">Check-in / Check-out</span>
                <span className="font-medium text-[#341F12] tabular-nums">
                  {HOTEL_INFO.checkInTime} / {HOTEL_INFO.checkOutTime}
                </span>
              </div>
              <div className="px-5 py-3.5 text-xs text-[#685243] bg-[#FAF6F1]">
                Children 12 & under stay free in existing bedding. Extra bed (max 1): INR 1,500 + taxes/night.
              </div>
              <div className="px-5 py-3.5 flex justify-between items-center text-sm gap-4">
                <span className="text-[#685243]">Direct Rates & Availability</span>
                <a
                  href={HOTEL_INFO.bookingEngineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#70421C] underline underline-offset-4 text-right"
                >
                  Check live availability (Best Price · No Hidden Fees)
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-[#341F12] mb-4">Verified Amenities</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#241811]">
                {room.amenities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#70421C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 bg-[#F1EAE1] border border-[#E4D8CA] space-y-3">
              <div className="text-xs uppercase tracking-widest text-[#70421C]">
                Direct Reservations Desk
              </div>
              <p className="text-xs text-[#685243] leading-relaxed">
                For instant availability, customized stay inclusions, or group enquiries, speak
                with our Lucknow reservations team directly.
              </p>
              <a
                href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#341F12] hover:underline"
              >
                <Phone className="w-4 h-4" /> {HOTEL_INFO.contact.reservationMobile}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F1EAE1] border-t border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Continue Exploring
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">Similar Accommodations</h2>
            </div>
            <Link
              to="/accommodation"
              className="text-xs uppercase tracking-[0.18em] text-[#341F12] hover:text-[#70421C]"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {similarRooms.map((item) => (
              <TiltCard key={item.slug} className="bg-[#FAF6F1] border border-[#E4D8CA] group">
                <Link to={`/accommodation/${item.slug}`} className="block">
                  <div className="aspect-[4/3] overflow-hidden">
                    <EditorialImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imageFocus}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-[#685243] tabular-nums mb-1">
                      {item.category} · {item.area}
                    </div>
                    <h3 className="font-serif text-2xl text-[#341F12]">{item.name}</h3>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#70421C]">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={roomGallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + roomGallery.length) % roomGallery.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % roomGallery.length
          )
        }
      />
    </div>
  );
};
