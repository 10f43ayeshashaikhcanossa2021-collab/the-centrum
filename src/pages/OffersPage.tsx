import React, { useState } from 'react';
import { ExternalLink, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ARCHIVED_OFFERS, HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

const OFFER_CATEGORIES = [
  'All Categories',
  'Stay Packages',
  'Wellness Experiences',
  'Dining Experiences',
  'Seasonal Offers',
  'Celebration Packages',
] as const;

const PACKAGE_TRACKS = [
  {
    category: 'Stay Packages',
    title: 'Curated Weekend & Extended Stays',
    description:
      'Bespoke residential stay inclusions across Deluxe Rooms, Suites, and The Centrum Villas arranged directly with Reservations.',
  },
  {
    category: 'Wellness Experiences',
    title: 'Elysium Spa & Restorative Retreats',
    description:
      'Combined room and Elysium Wellness Centre enquiries tailored for quiet rest, spa therapies, and fitness leisure.',
  },
  {
    category: 'Dining Experiences',
    title: 'Awadhi & Culinary Evenings',
    description:
      'Enquire regarding curated dining privileges at Dum, Plum, Pendulum Bar, and Aurum Patisserie.',
  },
  {
    category: 'Seasonal Offers',
    title: 'Festive & Seasonal Hospitality',
    description:
      'Limited-window seasonal stay and dining packages verified directly at the time of booking.',
  },
  {
    category: 'Celebration Packages',
    title: 'Milestones, Anniversaries & Family Gatherings',
    description:
      'Custom in-room celebration amenities, private dining touches, and villa stays for special occasions.',
  },
];

export const OffersPage: React.FC = () => {
  useDocumentMeta({
    title: 'Offers & Packages – The Centrum, Lucknow',
    description:
      'Enquire for verified seasonal stay packages, Elysium wellness experiences, culinary privileges, and celebration packages at The Centrum, Lucknow.',
  });

  const [selectedCat, setSelectedCat] =
    useState<(typeof OFFER_CATEGORIES)[number]>('All Categories');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [categoryInterest, setCategoryInterest] = useState('Stay Packages');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleTracks =
    selectedCat === 'All Categories'
      ? PACKAGE_TRACKS
      : PACKAGE_TRACKS.filter((p) => p.category === selectedCat);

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
        eyebrow="Packages & Privileges"
        title="Offers & Curated Experiences"
        description="In keeping with verified rate accuracy, active promotional tariffs, validity dates, and package terms are confirmed directly via our official booking portal or reservations desk."
        breadcrumb={[{ label: 'Offers & Packages' }]}
      />

      {/* Enquire for Current Offers Spotlight */}
      <section className="py-16 bg-[#F1EAE1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.centrumSuite}
              alt="The Centrum Suite stay atmosphere"
              className="aspect-[4/3] border border-[#E4D8CA]"
              priority
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              Live Verification Notice
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Enquire for Current Offers
            </h2>
            <p className="text-sm text-[#685243] leading-relaxed">
              Rather than displaying unverified promotional pricing or expired seasonal offers, our
              reservations specialists confirm active packages, applicable dates, and terms
              and conditions directly for your travel window.
            </p>
            <div className="bg-[#FAF6F1] border border-[#E4D8CA] p-5 text-xs text-[#685243] space-y-2">
              <div className="font-medium text-[#341F12]">General Package Terms & Conditions:</div>
              <p>
                · All offers are subject to room availability, blackout dates, and applicable taxes
                at the time of booking.
              </p>
              <p>
                · Package inclusions cannot be combined with other corporate or negotiated rates
                unless explicitly confirmed by Reservations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={HOTEL_INFO.bookingEngineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Check Official Booking Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF6F1] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.reservationMobile}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Category Filters & Tracks */}
      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {OFFER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors whitespace-nowrap ${
                  selectedCat === cat
                    ? 'bg-[#341F12] text-[#FAF6F1]'
                    : 'bg-white text-[#241811] border border-[#E4D8CA] hover:bg-[#F1EAE1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {visibleTracks.map((track, idx) => (
              <Reveal key={track.title} delay={idx * 0.04}>
                <TiltCard className="bg-white border border-[#E4D8CA] p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-[#70421C] mb-2">
                      {track.category}
                    </div>
                    <h3 className="font-serif text-2xl text-[#341F12]">{track.title}</h3>
                    <p className="mt-3 text-sm text-[#685243] leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E4D8CA] flex items-center justify-between text-xs">
                    <span className="text-[#685243]">Validity: On Enquiry</span>
                    <a
                      href="#offer-enquiry"
                      onClick={() => setCategoryInterest(track.category)}
                      className="text-[#341F12] font-medium uppercase tracking-wider hover:text-[#70421C]"
                    >
                      Enquire
                    </a>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* Enquiry Form */}
          <div id="offer-enquiry" className="max-w-2xl mx-auto bg-white border border-[#E4D8CA] p-8 sm:p-10">
            <h2 className="font-serif text-3xl text-[#341F12]">Request Active Package Details</h2>
            <p className="text-sm text-[#685243] mt-2 mb-6">
              Share your preferred travel dates and experience category to receive verified rates
              and terms.
            </p>
            {submitted ? (
              <div className="p-6 bg-[#F1EAE1] border border-[#E4D8CA] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
                <h3 className="font-serif text-2xl text-[#341F12]">Offer Enquiry Recorded</h3>
                <p className="text-sm text-[#685243]">
                  Thank you, {name}. Your interest in {categoryInterest} has been logged. Please
                  contact {HOTEL_INFO.contact.reservationEmail} for live package confirmation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-widest text-[#341F12] underline"
                >
                  New Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                    <label htmlFor="off-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="off-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="off-email" className="block text-xs font-medium mb-1">
                      Email *
                    </label>
                    <input
                      id="off-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="off-phone" className="block text-xs font-medium mb-1">
                      Phone *
                    </label>
                    <input
                      id="off-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="off-cat" className="block text-xs font-medium mb-1">
                      Package Category
                    </label>
                    <select
                      id="off-cat"
                      value={categoryInterest}
                      onChange={(e) => setCategoryInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm bg-white focus:outline-none focus:border-[#341F12]"
                    >
                      {PACKAGE_TRACKS.map((t) => (
                        <option key={t.category} value={t.category}>
                          {t.category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="off-notes" className="block text-xs font-medium mb-1">
                    Preferred Dates or Requirements
                  </label>
                  <textarea
                    id="off-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                >
                  Enquire for Current Offers
                </button>
              </form>
            )}
          </div>

          {/* Past Seasonal Promotions Archive */}
          <div className="mt-20 pt-16 border-t border-[#E4D8CA]">
            <div className="mb-10">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Seasonal Archive · Official Records
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">
                Previous Culinary & Seasonal Campaigns
              </h2>
              <p className="text-xs text-[#685243] mt-2">
                These prior seasonal festivals and dining offers hosted at The Centrum have concluded and are archived for reference only.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ARCHIVED_OFFERS.map((offer) => (
                <div
                  key={offer.title}
                  className="bg-white border border-[#E4D8CA] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#70421C]">
                      {offer.category}
                    </div>
                    <h3 className="font-serif text-xl text-[#341F12] mt-1">{offer.title}</h3>
                    <p className="mt-2 text-xs text-[#685243] leading-relaxed">{offer.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E4D8CA] text-[11px] uppercase tracking-widest text-[#685243]">
                    {offer.status}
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
