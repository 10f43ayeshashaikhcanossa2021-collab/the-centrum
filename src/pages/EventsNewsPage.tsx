import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ARCHIVED_EVENTS, HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

const EXPERIENCE_HIGHLIGHTS = [
  {
    category: 'Experiences at The Centrum',
    title: '6 Acres of Resort Calm, Culture & Culinary Showcases',
    status: 'Signature Lifestyle Experience',
    description:
      'From interactive Awadhi thali traditions and wine-and-dine pairings at Plum & Dum to Kathak cultural evenings and morning yoga across our tranquil six-acre grounds.',
    image: IMAGES.dumDining,
    to: '/dining/dum',
  },
  {
    category: 'Elysium & Poolside Living',
    title: 'Holistic Wellness, Aqua Yoga & Court Recreation',
    status: 'Daily 07:00 AM – 07:00 PM',
    description:
      'Rejuvenate at Elysium Wellness Centre & Salon, take laps in the semi-Olympic pool, or book tennis, squash, half-court basketball, table tennis, and billiards.',
    image: IMAGES.yogaSanctuary,
    to: '/wellness',
  },
  {
    category: 'Property Credentials',
    title: 'Ministry of Tourism Five-Star Classification',
    status: 'Verified Property Record',
    description:
      'Established under the UP Investors Summit and certified as a five-star hotel & resort by the Ministry of Tourism, Government of India, following HRACC recommendation.',
    image: IMAGES.heroResort,
    to: '/about-us',
  },
];

export const EventsNewsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Experiences, News & Events – The Centrum, Lucknow',
    description:
      'Discover curated experiences at The Centrum Lucknow, hotel milestones, and our archive of seasonal festivities, celebrations, and wellness gatherings.',
  });

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Experiences & Calendar"
        title="Experiences, Events & Hotel Announcements"
        description="Explore lifestyle experiences across our six-acre Sushant Golf City estate, official hotel milestones, and past seasonal celebrations."
        breadcrumb={[{ label: 'Experiences & Events' }]}
      />

      <section className="py-10 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#241811]">
            <Calendar className="w-4 h-4 text-[#70421C] shrink-0" />
            <span>
              Upcoming festive event schedules are announced live upon confirmation via official
              The Centrum channels.
            </span>
          </div>
          <a
            href={HOTEL_INFO.experiencesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#341F12] font-medium hover:underline whitespace-nowrap"
          >
            Official Experiences Portal <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EXPERIENCE_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <TiltCard className="bg-white border border-[#E4D8CA] flex flex-col h-full group">
                  <div className="overflow-hidden aspect-[4/3]">
                    <EditorialImage
                      src={item.image}
                      alt={item.title}
                      objectPosition="object-center"
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                      priority={idx === 0}
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#70421C] mb-2">
                        {item.category} · {item.status}
                      </div>
                      <h2 className="font-serif text-2xl text-[#341F12]">{item.title}</h2>
                      <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#E4D8CA]">
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#341F12] hover:text-[#70421C] transition-colors"
                      >
                        Explore More <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Past Events Archive */}
          <div className="pt-14 border-t border-[#E4D8CA]">
            <div className="mb-8">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Event History · Official Archive
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">
                Notable Past Celebrations & Gatherings
              </h2>
              <p className="text-xs text-[#685243] mt-2">
                Concluded annual celebrations and special events archived for reference.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARCHIVED_EVENTS.map((ev) => (
                <div
                  key={ev.title}
                  className="bg-white border border-[#E4D8CA] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#70421C]">
                      {ev.category}
                    </div>
                    <h3 className="font-serif text-xl text-[#341F12] mt-1">{ev.title}</h3>
                    <p className="mt-2.5 text-xs text-[#685243] leading-relaxed">{ev.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E4D8CA] text-[11px] uppercase tracking-widest text-[#685243]">
                    {ev.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
