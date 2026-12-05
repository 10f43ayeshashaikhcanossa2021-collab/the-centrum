import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Phone } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { DINING_VENUES, HOTEL_INFO } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { TiltCard } from '../components/TiltCard';
import { Reveal } from '../components/Reveal';

export const DiningPage: React.FC = () => {
  useDocumentMeta({
    title: 'Dining & Restaurants – The Centrum, Lucknow',
    description:
      'Discover four dining destinations at The Centrum, Lucknow: Plum multi-cuisine restaurant, Dum Awadhi fine dining, Pendulum Bar rooftop lounge, and Aurum patisserie.',
  });

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Culinary Craftsmanship"
        title="Dining & Lounges at The Centrum"
        description="From slow-cooked Awadhi culinary heritage at Dum and multi-cuisine refinement at Plum to rooftop evenings at Pendulum Bar and artisanal patisserie at Aurum."
        breadcrumb={[{ label: 'Dining' }]}
      />

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-14">
          {DINING_VENUES.map((venue, idx) => (
            <Reveal key={venue.slug} delay={idx * 0.05}>
              <TiltCard className="bg-white border border-[#E4D8CA] overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div
                    className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <EditorialImage
                      src={venue.image}
                      alt={`${venue.name} – ${venue.subtitle}`}
                      objectPosition={venue.imageFocus}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                      priority={idx === 0}
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#70421C]">
                        <span>{venue.subtitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{venue.setting}</span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12] mt-2">
                        {venue.name}
                      </h2>
                      <p className="mt-4 text-base text-[#685243] leading-relaxed">
                        {venue.overview}
                      </p>
                      <ul className="mt-6 space-y-2 text-sm text-[#241811]">
                        {venue.experienceHighlights.map((item) => (
                          <li key={item}>· {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#E4D8CA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-[#685243] flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#70421C] shrink-0" />
                        <span className="font-medium text-[#341F12] tabular-nums">{venue.timings}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={venue.menuUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F1EAE1] transition-colors whitespace-nowrap"
                        >
                          Official Menu (PDF)
                        </a>
                        <Link
                          to={`/dining/${venue.slug}`}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors whitespace-nowrap"
                        >
                          Explore {venue.name} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[#F1EAE1] border-t border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[#341F12]">
              Table Enquiries & Private Dining
            </h2>
            <p className="text-sm text-[#685243] mt-1">
              For restaurant reservations contact {HOTEL_INFO.contact.reservationEmail},{' '}
              {HOTEL_INFO.contact.generalPhone}, or {HOTEL_INFO.contact.reservationMobile}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.reservationMobile}
            </a>
            <a
              href={`tel:${HOTEL_INFO.contact.generalTel}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> Call {HOTEL_INFO.contact.generalPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
