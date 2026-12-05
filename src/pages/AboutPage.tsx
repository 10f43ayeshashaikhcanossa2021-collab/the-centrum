import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FAQ_ITEMS, HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { FaqAccordion } from '../components/FaqAccordion';
import { useBooking } from '../layouts/MainLayout';

export const AboutPage: React.FC = () => {
  useDocumentMeta({
    title: 'About Us – The Centrum, Lucknow',
    description:
      'Learn about The Centrum in Sushant Golf City, Lucknow—a five-star property certified by the Ministry of Tourism, Government of India, offering 162 rooms, suites, and villas.',
  });

  const { openBooking } = useBooking();

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Our Story & Philosophy
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            Contemporary Five-Star Resort Living in the Heart of New Lucknow
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            Operated under Anahita Hospitality LLP in Sushant Golf City, The Centrum unites modern
            architectural proportion, landscaped resort serenity, and gracious Awadhi warmth.
          </p>
        </div>
      </section>

      {/* HRACC Certification Band */}
      <section className="py-10 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#341F12] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-sm text-[#241811] font-medium">
              {HOTEL_INFO.certification}
            </p>
          </div>
          <span className="text-xs text-[#685243] tabular-nums whitespace-nowrap">
            162 Guest Accommodations · Sushant Golf City
          </span>
        </div>
      </section>

      {/* Alternating Section 1: Architecture & Design */}
      <section className="py-20 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.exteriorView}
              alt="The Centrum, Lucknow exterior facade and landscaped grounds"
              className="aspect-[16/10] border border-[#E4D8CA]"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              01. Architecture & Design
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Designed Around Light, Water & Open Lawns
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              Rather than rising as a dense city tower, The Centrum unfolds horizontally across
              Sushant Golf City. Broad stone colonnades, warm timber louvers, and expansive glass
              elevations open guests directly toward reflection waters and manicured resort greens.
            </p>
            <p className="text-base text-[#685243] leading-relaxed">
              Interiors embrace calm natural textures—warm ivory textiles, dark walnut millwork,
              and muted brushed brass—creating an unhurried sanctuary equally suited to executive
              travellers and multi-generational family retreats.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Alternating Section 2: Resort Atmosphere & Guest Experience */}
      <section className="py-20 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              02. Resort Atmosphere
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Effortless Hospitality Across 162 Sanctuaries
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              From Deluxe and Premium Rooms overlooking the central gardens and swimming pool to
              Executive, Junior, and The Centrum Suites and secluded private Villas, every stay is
              grounded in attentive five-star service.
            </p>
            <p className="text-base text-[#685243] leading-relaxed">
              Whether dining on slow-cooked Awadhi flavours at Dum, meeting for skyline views at
              Pendulum Bar, or unwinding inside the Elysium Wellness Centre, guests experience
              Lucknow’s warmth through a distinctly contemporary lens.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                to="/accommodation"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Explore Rooms & Villas <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => openBooking()}
                className="px-6 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
              >
                Book a Stay
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
            <EditorialImage
              src={IMAGES.aboutGallery1}
              alt="The Centrum resort architecture and courtyard greenery"
              className="aspect-[4/3] border border-[#E4D8CA]"
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[920px] mx-auto px-6 sm:px-8">
          <Reveal className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
              Guest Information
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
};
