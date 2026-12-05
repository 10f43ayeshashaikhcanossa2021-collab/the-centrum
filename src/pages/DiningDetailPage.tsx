import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Phone,
  CheckCircle2,
  AlertCircle,
  Maximize2,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { DINING_VENUES, HOTEL_INFO } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { TiltCard } from '../components/TiltCard';
import { LightboxModal } from '../components/LightboxModal';

export const DiningDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const venue = DINING_VENUES.find((v) => v.slug === slug) || DINING_VENUES[0];
  const otherVenues = DINING_VENUES.filter((v) => v.slug !== venue.slug);

  useDocumentMeta({
    title: `${venue.name} – ${venue.subtitle} | The Centrum, Lucknow`,
    description: `${venue.name} at The Centrum, Lucknow. ${venue.shortDescription}`,
  });

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setError('');
  }, [slug]);

  const venueGallery = venue.gallery.map((imgUrl, idx) => ({
    id: `${venue.slug}-${idx}`,
    title: `${venue.name} — View ${idx + 1}`,
    category: 'Dining' as const,
    caption: `${venue.subtitle} · ${venue.timings}`,
    image: imgUrl,
    imageFocus: venue.imageFocus,
    aspectClass: 'aspect-[4/3]',
    isIllustrative: false,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !phone.trim() || !date) {
      setError('Please complete your name, email, phone number, and preferred date.');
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
      <section className="py-12 sm:py-16 bg-[#341F12] text-[#FAF6F1] border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <Link
            to="/dining"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D5B596] hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Dining Venues
          </Link>
          <p className="text-xs tracking-[0.22em] uppercase text-[#D5B596] mb-2">
            {venue.subtitle} · {venue.cuisine}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl">{venue.name}</h1>
          <p className="mt-4 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            {venue.shortDescription}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D5B596] tabular-nums">
            <Clock className="w-3.5 h-3.5" /> Open Daily: {venue.timings}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="relative group">
              <EditorialImage
                src={venue.image}
                alt={`${venue.name} dining atmosphere`}
                objectPosition={venue.imageFocus}
                className="aspect-[4/3] border border-[#E4D8CA]"
                priority
              />
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                aria-label={`Inspect ${venue.name} photographs`}
                className="absolute top-4 right-4 p-2.5 bg-[#341F12]/85 text-[#FAF6F1] hover:bg-[#341F12] transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            {venue.gallery.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {venue.gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="border border-[#E4D8CA] overflow-hidden group text-left"
                  >
                    <EditorialImage
                      src={imgUrl}
                      alt={`${venue.name} view ${idx + 1}`}
                      className="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
            <div>
              <h2 className="font-serif text-3xl text-[#341F12]">Culinary Experience</h2>
              <p className="mt-4 text-base text-[#685243] leading-relaxed">{venue.overview}</p>
            </div>

            <div className="bg-white border border-[#E4D8CA] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-2xl text-[#341F12]">Venue Highlights</h3>
                <a
                  href={venue.menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.16em] font-medium text-[#70421C] underline underline-offset-4 hover:text-[#341F12]"
                >
                  View Official Menu (PDF)
                </a>
              </div>
              <ul className="space-y-3 text-sm text-[#241811]">
                {venue.experienceHighlights.map((item) => (
                  <li
                    key={item}
                    className="pb-3 border-b border-[#E4D8CA] last:border-none last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#70421C]">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{venue.timingsNote}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E4D8CA] p-6 sm:p-8 lg:sticky lg:top-28">
              <p className="text-xs uppercase tracking-[0.2em] text-[#70421C]">
                Table Reservation Enquiry
              </p>
              <h2 className="font-serif text-3xl text-[#341F12] mt-1">
                Enquire for {venue.name}
              </h2>
              <p className="text-xs text-[#685243] mt-2 leading-relaxed">
                Submit a dining enquiry below or call our desk directly on{' '}
                <a
                  href={`tel:${HOTEL_INFO.contact.generalTel}`}
                  className="text-[#341F12] font-medium underline"
                >
                  {HOTEL_INFO.contact.generalPhone}
                </a>
                .
              </p>

              {submitted ? (
                <div className="mt-6 p-6 bg-[#F1EAE1] border border-[#E4D8CA] text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
                  <h3 className="font-serif text-2xl text-[#341F12]">Dining Enquiry Sent</h3>
                  <p className="text-xs text-[#685243] leading-relaxed">
                    Thank you, {name}. Your table enquiry for {guests} guests at {venue.name} on{' '}
                    {date} has been recorded for demonstration. Please call{' '}
                    {HOTEL_INFO.contact.generalPhone} to confirm live seating.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-widest text-[#341F12] underline"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-red-900 text-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="dining-name" className="block text-xs font-medium mb-1">
                      Guest Name *
                    </label>
                    <input
                      id="dining-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dining-email" className="block text-xs font-medium mb-1">
                        Email *
                      </label>
                      <input
                        id="dining-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="dining-phone" className="block text-xs font-medium mb-1">
                        Phone *
                      </label>
                      <input
                        id="dining-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dining-date" className="block text-xs font-medium mb-1">
                        Preferred Date *
                      </label>
                      <input
                        id="dining-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="dining-guests" className="block text-xs font-medium mb-1">
                        Party Size
                      </label>
                      <select
                        id="dining-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm bg-white focus:outline-none focus:border-[#341F12]"
                      >
                        {['1', '2', '3', '4', '5', '6', '8+'].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="dining-notes" className="block text-xs font-medium mb-1">
                      Preferences or Occasion
                    </label>
                    <textarea
                      id="dining-notes"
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
                    Submit Dining Enquiry
                  </button>
                  <div className="pt-2 text-center">
                    <a
                      href={`tel:${HOTEL_INFO.contact.generalTel}`}
                      className="inline-flex items-center gap-1.5 text-xs text-[#341F12] hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call {HOTEL_INFO.contact.generalPhone}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Other Dining Venues */}
      <section className="py-16 bg-[#F1EAE1] border-t border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <h2 className="font-serif text-3xl text-[#341F12] mb-8">More Culinary Destinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {otherVenues.map((other) => (
              <TiltCard key={other.slug} className="bg-[#FAF6F1] border border-[#E4D8CA] p-6">
                <Link to={`/dining/${other.slug}`} className="block space-y-2">
                  <div className="text-xs uppercase tracking-wider text-[#70421C]">
                    {other.subtitle}
                  </div>
                  <h3 className="font-serif text-2xl text-[#341F12]">{other.name}</h3>
                  <p className="text-sm text-[#685243] leading-relaxed">{other.shortDescription}</p>
                  <div className="pt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#341F12]">
                    View Venue <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={venueGallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + venueGallery.length) % venueGallery.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % venueGallery.length
          )
        }
      />
    </div>
  );
};
