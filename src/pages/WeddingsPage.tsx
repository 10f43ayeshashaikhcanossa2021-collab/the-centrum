import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GALLERY_ITEMS, HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { LightboxModal } from '../components/LightboxModal';

const CELEBRATION_TYPES = [
  {
    title: 'Wedding Ceremonies & Receptions',
    description:
      'Open-air landscaped lawns and architectural banquet venues suited to timeless evening receptions and sacred ceremonies.',
  },
  {
    title: 'Pre-Wedding & Engagement Soirées',
    description:
      'Versatile poolside decks and courtyard settings designed for sangeet evenings, mehendi mornings, and family brunches.',
  },
  {
    title: 'Poolside Celebrations & Milestones',
    description:
      'Twilight reflections across the semi-Olympic pool create an atmospheric backdrop for anniversaries and private social gatherings.',
  },
  {
    title: 'Guest Accommodation & Hospitality',
    description:
      'Seamless residential stays across 162 rooms, suites, and private villas for visiting families and wedding guests.',
  },
];

export const WeddingsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Weddings & Celebrations – The Centrum, Lucknow',
    description:
      'Host destination weddings, pre-wedding celebrations, poolside receptions, and social gatherings at The Centrum, Lucknow.',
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

  const weddingGallery = GALLERY_ITEMS.filter(
    (g) => g.category === 'Weddings & Events' || g.category === 'Hotel Architecture' || g.category === 'Villas'
  );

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
    <div className="pt-20">
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Weddings & Celebrations
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            Celebrations Framed by Lawns, Water & Five-Star Warmth
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            From intimate engagement gatherings and poolside evenings to grand wedding receptions,
            The Centrum offers a serene resort setting in Sushant Golf City, Lucknow.
          </p>
          <div className="mt-8">
            <a
              href="#wedding-enquiry"
              className="inline-block px-7 py-3.5 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F1EAE1] transition-colors"
            >
              Plan Your Wedding
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-14">
          <Reveal>
            <EditorialImage
              src={IMAGES.weddingLawn}
              alt="The Forum Wedding Lawn at The Centrum, Lucknow"
              className="aspect-[16/9] max-h-[560px] border border-[#E4D8CA]"
              priority
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CELEBRATION_TYPES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="bg-white border border-[#E4D8CA] p-8 h-full">
                  <div className="text-xs text-[#70421C] tracking-widest mb-2 tabular-nums">
                    0{idx + 1}.
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#341F12]">{item.title}</h2>
                  <p className="mt-3 text-sm text-[#685243] leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-16 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <h2 className="font-serif text-3xl text-[#341F12] mb-8">Venue Atmospheres</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {weddingGallery.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(index)}
                className="text-left group border border-[#E4D8CA] bg-[#FAF6F1] overflow-hidden"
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
              Venue specifications, custom culinary menus, lawn availability, and residential room
              blocks are tailored upon consultation with our banquet specialists.
            </p>
            <div className="bg-white border border-[#E4D8CA] p-6 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#70421C]" />
                <div>
                  <a href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`} className="font-medium text-[#341F12] hover:underline">
                    {HOTEL_INFO.contact.reservationMobile}
                  </a>{' '}
                  <span className="text-[#685243]">/</span>{' '}
                  <a href={`tel:${HOTEL_INFO.contact.generalTel}`} className="font-medium text-[#341F12] hover:underline">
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
                      <option>Engagement Celebration</option>
                      <option>Social / Milestone Gathering</option>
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
                    placeholder="Share preferred spaces (lawn, poolside, banquet), room requirements, or dates..."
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
