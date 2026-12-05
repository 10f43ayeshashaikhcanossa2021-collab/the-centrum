import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

const EDITORIAL_TOPICS = [
  {
    category: 'Hotel Events & Dining',
    title: 'Seasonal Culinary & Awadhi Gatherings',
    status: 'Awaiting Verified Schedule',
    description:
      'Special dining menus at Dum and Plum, chef showcases, and rooftop evenings at Pendulum Bar are announced exclusively once confirmed by the hotel team.',
    image: IMAGES.dumDining,
    to: '/dining/dum',
  },
  {
    category: 'Festivals & Celebrations',
    title: 'Festive Season Hospitality',
    status: 'Awaiting Verified Schedule',
    description:
      'Seasonal festival celebrations, family dining experiences, and holiday lawn gatherings in Sushant Golf City are published with confirmed dates upon release.',
    image: IMAGES.weddingLawn,
    to: '/weddings-celebrations',
  },
  {
    category: 'Property Announcements',
    title: 'Ministry of Tourism Five-Star Classification',
    status: 'Verified Property Record',
    description:
      'The Centrum, Lucknow is certified as a five-star property by the Ministry of Tourism, Government of India, following HRACC recommendation.',
    image: IMAGES.heroResort,
    to: '/about-us',
  },
];

export const EventsNewsPage: React.FC = () => {
  useDocumentMeta({
    title: 'News & Events – The Centrum, Lucknow',
    description:
      'Hotel announcements, seasonal dining gatherings, festivals, and verified property updates from The Centrum, Lucknow.',
  });

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Journal & Calendar
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            News, Festivals & Hotel Events
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            Stay informed on culinary pop-ups, seasonal celebrations, and official property
            announcements at The Centrum, Lucknow.
          </p>
        </div>
      </section>

      <section className="py-10 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#241811]">
            <Calendar className="w-4 h-4 text-[#70421C] shrink-0" />
            <span>
              No unverified future event dates are published here. Confirm upcoming calendars
              directly with the property.
            </span>
          </div>
          <a
            href={HOTEL_INFO.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#341F12] font-medium hover:underline whitespace-nowrap"
          >
            Official Announcements <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_TOPICS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <article className="bg-white border border-[#E4D8CA] flex flex-col h-full">
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  objectPosition="object-left"
                  className="aspect-[4/3]"
                />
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
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#341F12] hover:text-[#70421C]"
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
