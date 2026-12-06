import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ABOUT_HERITAGE, FAQ_ITEMS, HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { useBooking } from '../layouts/MainLayout';

export const AboutPage: React.FC = () => {
  useDocumentMeta({
    title: 'About Us – The Centrum, Lucknow',
    description:
      'Learn about The Centrum in Sushant Golf City, Lucknow—a five-star property across six landscaped acres offering 162 rooms, 30 suites, and 10 private villas.',
  });

  const { openBooking } = useBooking();

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Our Story & Philosophy"
        title="Contemporary Five-Star Resort Living Across Six Landscaped Acres"
        description="Operated under Anahita Hospitality LLP in Sushant Golf City, The Centrum unites modern architectural proportion, artisan craftsmanship, and soulful Awadhi hospitality."
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* HRACC Certification Band */}
      <section className="py-8 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#341F12] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-sm text-[#241811] font-medium">{HOTEL_INFO.certification}</p>
          </div>
          <span className="text-xs text-[#685243] tabular-nums whitespace-nowrap">
            6 Acres · 162 Rooms, Suites & Villas
          </span>
        </div>
      </section>

      {/* Alternating Section 1: Architecture & Design + Fingerprint Symbol */}
      <section className="py-20 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.exteriorView}
              alt="The Centrum, Lucknow exterior facade and landscaped grounds"
              className="aspect-[16/10] border border-[#E4D8CA]"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] tabular-nums">
              01. Architectural Identity
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              The Fingerprint — A Symbol of Uniqueness
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              The Centrum, as its name suggests, was conceived around passion and appreciation for
              the individuality of every mind. Chosen as the property’s defining branding emblem,
              the Fingerprint informs inclusive spatial design across the estate.
            </p>
            <p className="text-base text-[#685243] leading-relaxed">
              Rather than rising as an enclosed tower, The Centrum unfolds horizontally across six
              acres in Sushant Golf City—integrating broad stone colonnades, timber louvers, and
              courtyard reflections alongside curated Indian arts and sustainability practices.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href={HOTEL_INFO.coffeeTableBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#341F12] border-b border-[#341F12] pb-1 hover:text-[#70421C] hover:border-[#70421C] transition-colors"
              >
                View The Centrum Coffee Table Book (PDF) <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={HOTEL_INFO.virtualTourUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#70421C] hover:text-[#341F12] transition-colors"
              >
                Virtual Tour <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Art & The Artisans */}
      <section className="py-20 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
              The Art & The Artisans
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Handcrafted Elements, Mudras & Brick Relief Art
            </h2>
            <p className="mt-3 text-sm text-[#685243] leading-relaxed">
              Hand crafting lies at the heart of Indian design sensibility—manifesting from
              intricate reception chandeliers down to symbolic door handles and sun-reactive pool
              murals.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_HERITAGE.designSymbols.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <TiltCard className="bg-[#FAF6F1] border border-[#E4D8CA] p-7 h-full">
                  <div className="text-xs text-[#70421C] tracking-widest mb-3 tabular-nums">
                    0{idx + 1}.
                  </div>
                  <h3 className="font-serif text-2xl text-[#341F12]">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                    {item.description}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Management Pillars */}
      <section className="py-20 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Vision & Stewardship
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                Leadership & Pillars of The Centrum
              </h2>
            </div>
            <p className="text-xs text-[#685243] max-w-md">{HOTEL_INFO.villaAndSuiteNote}</p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal className="lg:col-span-4 bg-white border border-[#E4D8CA] overflow-hidden flex flex-col">
              <div className="aspect-[4/4.2] w-full overflow-hidden border-b border-[#E4D8CA]">
                <EditorialImage
                  src={ABOUT_HERITAGE.visionary.image}
                  alt={`${ABOUT_HERITAGE.visionary.name} — ${ABOUT_HERITAGE.visionary.role} at The Centrum, Lucknow`}
                  objectPosition="object-top"
                  className="w-full h-full"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#70421C]">
                    {ABOUT_HERITAGE.visionary.role}
                  </div>
                  <h3 className="font-serif text-3xl text-[#341F12] mt-1">
                    {ABOUT_HERITAGE.visionary.name}
                  </h3>
                  <p className="mt-4 text-sm text-[#685243] leading-relaxed italic">
                    “{ABOUT_HERITAGE.visionary.quote}”
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.05}
              className="lg:col-span-4 bg-white border border-[#E4D8CA] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden border-b border-[#E4D8CA]">
                <EditorialImage
                  src={ABOUT_HERITAGE.generalManager.image}
                  alt={`${ABOUT_HERITAGE.generalManager.name} — ${ABOUT_HERITAGE.generalManager.role} at The Centrum, Lucknow`}
                  objectPosition="object-top"
                  className="w-full h-full"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#70421C]">
                    {ABOUT_HERITAGE.generalManager.role}
                  </div>
                  <h3 className="font-serif text-3xl text-[#341F12] mt-1">
                    {ABOUT_HERITAGE.generalManager.name}
                  </h3>
                  <p className="mt-4 text-sm text-[#685243] leading-relaxed italic">
                    “{ABOUT_HERITAGE.generalManager.quote}”
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 bg-[#341F12] text-[#FAF6F1] p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#D5B596] mb-5">
                  Management Pillars
                </div>
                <ul className="space-y-4">
                  {ABOUT_HERITAGE.managementPillarProfiles.map((pillar) => (
                    <li
                      key={pillar.name}
                      className="pb-4 border-b border-white/15 last:border-none last:pb-0 flex items-center gap-4"
                    >
                      <img
                        src={pillar.image}
                        alt={pillar.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover object-top border border-[#D5B596]/45 shrink-0"
                      />
                      <span className="font-serif text-xl text-[#FAF6F1]">
                        {pillar.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Alternating Section 2: Resort Atmosphere + Sanctuary CTA */}
      <section className="py-20 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] tabular-nums">
              02. Memorable Mentions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Established Under the UP Investors Summit
            </h2>
            <div className="space-y-4">
              {ABOUT_HERITAGE.institutionalMentions.map((mention) => (
                <div key={mention.speaker} className="bg-[#FAF6F1] border border-[#E4D8CA] p-5">
                  <p className="text-xs sm:text-sm text-[#685243] leading-relaxed italic">
                    “{mention.quote}”
                  </p>
                  <div className="mt-3 text-xs font-medium text-[#341F12]">
                    {mention.speaker}{' '}
                    <span className="text-[#70421C] font-normal">· {mention.designation}</span>
                  </div>
                </div>
              ))}
            </div>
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
