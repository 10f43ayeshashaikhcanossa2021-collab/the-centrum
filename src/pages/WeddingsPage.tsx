import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2, AlertCircle, Maximize2 } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  GALLERY_ITEMS,
  HOTEL_INFO,
  IMAGES,
  VENUE_CAPACITIES,
  WEDDING_TESTIMONIALS,
} from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { LightboxModal } from '../components/LightboxModal';

const CELEBRATION_TYPES = [
  {
    title: 'Laburnum & Landscaped Celebration Lawns',
    description:
      'Headlined by the 42,000 sq. ft. Laburnum Lawn accommodating up to 2,500 reception guests alongside The Fulcrum Lawn (5,500 sq. ft.) and The Forum Lawn (5,300 sq. ft.).',
  },
  {
    title: 'Terrarium Pool Lawn Soirées',
    description:
      "A 9,000 sq. ft. open-air poolside lawn (140' × 40') framed by evening water reflections, hosting up to 450 guests for sangeet, mehendi, and cocktail nights.",
  },
  {
    title: 'Grand Ballrooms: Fulcrum, Forum & Optimum',
    description:
      "Column-free air-conditioned ballrooms—The Fulcrum (6,500 sq. ft., 32' ceiling) and The Forum (6,200 sq. ft., 32' ceiling)—plus Optimum Hall (2,000 sq. ft.) for formal galas.",
  },
  {
    title: 'Guest Accommodation & Bespoke Hospitality',
    description:
      'Seamless residential stays across 162 rooms, 30 handcrafted suites, and 10 private villas for visiting families, wedding dignitaries, and guests.',
  },
];

export const WeddingsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Weddings & Celebrations – The Centrum, Lucknow',
    description:
      'Host destination weddings up to 2,500 guests across Laburnum Lawn (42,000 sq. ft.), Terrarium Pool Lawn, The Fulcrum, and The Forum Ballrooms at The Centrum, Lucknow.',
  });

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding & Reception');
  const [preferredDate, setPreferredDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const weddingGallery = [
    ...GALLERY_ITEMS.filter(
      (g) =>
        g.category === 'Weddings & Events' ||
        g.category === 'Hotel Architecture' ||
        g.category === 'Villas'
    ),
    {
      id: 'capacity-chart',
      title: 'Official Venue Capacity & Dimensions Chart',
      category: 'Weddings & Events' as const,
      caption:
        'Floor plan capacities across Laburnum, Terrarium Pool Lawn, The Fulcrum, The Forum, and Optimum.',
      image: IMAGES.venueCapacityChart,
      imageFocus: 'object-center',
      aspectClass: 'aspect-[4/3]',
      isIllustrative: false,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Weddings & Celebrations"
        title="Grand Lawns & Ballrooms Hosting Up to 2,500 Guests"
        description="With sprawling outdoor lawns, column-free 32-foot ballrooms, and the 9,000 sq. ft. Terrarium poolside deck, The Centrum tailors every wedding ritual and reception in Sushant Golf City, Lucknow."
        breadcrumb={[{ label: 'Weddings & Celebrations' }]}
        actions={
          <>
            <a
              href="#wedding-enquiry"
              className="inline-block px-7 py-3.5 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D5B596] hover:text-[#1F1108] transition-colors"
            >
              Plan Your Wedding
            </a>
            <a
              href="#venue-capacities"
              className="inline-block px-7 py-3.5 border border-[#FAF6F1]/40 text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-white/10 transition-colors"
            >
              View Venue Capacities
            </a>
          </>
        }
      />

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-14">
          <Reveal>
            <EditorialImage
              src={IMAGES.weddingLawn}
              alt="Wedding celebration lawns at The Centrum, Lucknow"
              className="aspect-[16/9] max-h-[560px] border border-[#E4D8CA]"
              priority
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CELEBRATION_TYPES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <TiltCard className="bg-white border border-[#E4D8CA] p-8 h-full">
                  <div className="text-xs text-[#70421C] tracking-widest mb-2 tabular-nums">
                    0{idx + 1}.
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#341F12]">{item.title}</h2>
                  <p className="mt-3 text-sm text-[#685243] leading-relaxed">{item.description}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Venue Capacity & Dimensions Chart */}
      <section id="venue-capacities" className="py-16 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Verified Floor Plan Specifications
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                Celebration Lawns & Ballrooms Capacity Matrix
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(weddingGallery.length - 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#1F1108] transition-colors self-start md:self-auto"
            >
              <Maximize2 className="w-3.5 h-3.5" /> View Official Capacity Chart
            </button>
          </div>

          <div className="overflow-x-auto bg-[#FAF6F1] border border-[#E4D8CA]">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="border-b border-[#E4D8CA] bg-[#341F12] text-[#FAF6F1] text-[11px] uppercase tracking-wider">
                  <th className="py-4 px-4 font-medium">Venue</th>
                  <th className="py-4 px-4 font-medium">L × W (Ft)</th>
                  <th className="py-4 px-4 font-medium">Area</th>
                  <th className="py-4 px-4 font-medium">PFA / Height</th>
                  <th className="py-4 px-4 font-medium">Social</th>
                  <th className="py-4 px-4 font-medium">Theatre</th>
                  <th className="py-4 px-4 font-medium">U-Shape</th>
                  <th className="py-4 px-4 font-medium">Cluster</th>
                  <th className="py-4 px-4 font-medium">Reception</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4D8CA] text-xs">
                {VENUE_CAPACITIES.filter(
                  (v) => v.category !== 'Multipurpose & Business' || v.name.startsWith('Optimum')
                ).map((venue) => (
                  <tr key={venue.name} className="hover:bg-[#F1EAE1]/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-serif text-lg text-[#341F12]">{venue.name}</div>
                      <div className="text-[11px] text-[#70421C]">{venue.category}</div>
                    </td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{venue.dimensions}</td>
                    <td className="py-4 px-4 tabular-nums font-medium text-[#341F12]">
                      {venue.areaSqFt}
                    </td>
                    <td className="py-4 px-4 tabular-nums text-[#685243]">
                      {venue.preFunctionSqFt} · {venue.heightFt}
                    </td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{venue.socialPax}</td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{venue.theatrePax}</td>
                    <td className="py-4 px-4 tabular-nums text-[#685243]">{venue.uShapePax}</td>
                    <td className="py-4 px-4 tabular-nums text-[#685243]">{venue.clusterPax}</td>
                    <td className="py-4 px-4 tabular-nums font-medium text-[#341F12]">
                      {venue.receptionPax}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <h2 className="font-serif text-3xl text-[#341F12] mb-8">
            Venue Atmospheres & Floor Chart
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {weddingGallery.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(index)}
                className="text-left group border border-[#E4D8CA] bg-white overflow-hidden hover:border-[#77553C] transition-colors"
              >
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.imageFocus}
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <h3 className="font-serif text-xl text-[#341F12]">{item.title}</h3>
                  <p className="text-xs text-[#685243] mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Guest Testimonials */}
      <section className="py-16 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="mb-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-1">
              You Said About Us
            </p>
            <h2 className="font-serif text-3xl text-[#341F12]">
              Wedding & Celebration Testimonials
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEDDING_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-[#FAF6F1] border border-[#E4D8CA] p-7 flex flex-col justify-between"
              >
                <p className="text-sm text-[#241811] leading-relaxed italic">“{item.quote}”</p>
                <footer className="mt-5 pt-3 border-t border-[#E4D8CA]">
                  <div className="font-serif text-xl text-[#341F12]">{item.author}</div>
                  <div className="text-xs uppercase tracking-wider text-[#70421C]">
                    {item.occasion}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Banquet Contact & Form */}
      <section id="wedding-enquiry" className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              Banquet & Wedding Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Speak With Our Celebrations Team
            </h2>
            <p className="text-sm text-[#685243] leading-relaxed">
              Venue availability, custom culinary menus, décor vendor coordination, and residential
              room blocks are tailored upon consultation with our banquet specialists.
            </p>
            <div className="bg-white border border-[#E4D8CA] p-6 space-y-4 text-sm">
              <div className="flex items-center gap-3 tabular-nums">
                <Phone className="w-4 h-4 text-[#70421C]" />
                <div>
                  <a
                    href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                    className="font-medium text-[#341F12] hover:underline"
                  >
                    {HOTEL_INFO.contact.reservationMobile}
                  </a>{' '}
                  <span className="text-[#685243]">/</span>{' '}
                  <a
                    href={`tel:${HOTEL_INFO.contact.generalTel}`}
                    className="font-medium text-[#341F12] hover:underline"
                  >
                    {HOTEL_INFO.contact.generalPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#70421C]" />
                <a
                  href={`mailto:${HOTEL_INFO.contact.banquetEmail}`}
                  className="font-medium text-[#341F12] hover:underline"
                >
                  {HOTEL_INFO.contact.banquetEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E4D8CA] p-8 sm:p-10">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
                <h3 className="font-serif text-2xl text-[#341F12]">Wedding Enquiry Received</h3>
                <p className="text-sm text-[#685243] max-w-md mx-auto">
                  Thank you, {name}. Your {eventType} enquiry has been logged. For immediate
                  consultation, please email {HOTEL_INFO.contact.banquetEmail} or call{' '}
                  {HOTEL_INFO.contact.reservationMobile}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-widest text-[#341F12] underline"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h3 className="font-serif text-2xl text-[#341F12] mb-2">
                  Wedding & Celebration Enquiry Form
                </h3>
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-red-900 text-xs"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="wed-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="wed-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="wed-email" className="block text-xs font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      id="wed-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="wed-phone" className="block text-xs font-medium mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="wed-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="wed-type" className="block text-xs font-medium mb-1">
                      Celebration Type
                    </label>
                    <select
                      id="wed-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm bg-white focus:outline-none focus:border-[#341F12]"
                    >
                      <option>Wedding & Reception</option>
                      <option>Pre-Wedding / Sangeet</option>
                      <option>Engagement Ceremony</option>
                      <option>Anniversary Celebration</option>
                      <option>Destination Wedding</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="wed-date" className="block text-xs font-medium mb-1">
                      Tentative Date
                    </label>
                    <input
                      id="wed-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="wed-req" className="block text-xs font-medium mb-1">
                    Celebration Vision & Requirements
                  </label>
                  <textarea
                    id="wed-req"
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Share preferred spaces (Laburnum Lawn, Terrarium Pool Lawn, Fulcrum/Forum Ballrooms), room requirements, or dates..."
                    className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                >
                  Submit Wedding Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <LightboxModal
        items={weddingGallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + weddingGallery.length) % weddingGallery.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % weddingGallery.length
          )
        }
      />
    </div>
  );
};
