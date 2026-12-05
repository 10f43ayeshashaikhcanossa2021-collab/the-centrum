import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Building,
  Briefcase,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FAQ_ITEMS, HOTEL_INFO, ROOMS, WEDDING_TESTIMONIALS } from '../data/hotelData';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

type EnquiryTab = 'General Contact' | 'Reservation Enquiry' | 'Banquet Enquiry';

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Contact Us – The Centrum, Lucknow',
    description:
      'Contact The Centrum in Sushant Golf City, Lucknow for room reservations (+91 72228 52222 / 0522-6722222), banquet bookings, or general hospitality enquiries.',
  });

  const [activeTab, setActiveTab] = useState<EnquiryTab>('General Contact');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roomCategory, setRoomCategory] = useState(ROOMS[0].name);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
    if (activeTab === 'Reservation Enquiry' && checkIn && checkOut) {
      if (new Date(checkOut) <= new Date(checkIn)) {
        setError('Check-out date must be after the check-in date.');
        return;
      }
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Connect With Us"
        title="Contact The Centrum, Lucknow"
        description="Reach our Lucknow hotel reception, room reservations desk, or banquet events team directly by telephone, email, or enquiry form."
        breadcrumb={[{ label: 'Contact Us' }]}
      />

      {/* Contact Cards */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Hotel Address */}
          <Reveal>
            <TiltCard className="bg-white border border-[#E4D8CA] p-7 space-y-3 h-full">
              <MapPin className="w-5 h-5 text-[#70421C]" />
              <h2 className="font-serif text-2xl text-[#341F12]">Hotel Address</h2>
              <p className="text-sm text-[#685243] leading-relaxed">
                {HOTEL_INFO.address.line1}
                <br />
                {HOTEL_INFO.address.line2}
                <br />
                {HOTEL_INFO.address.cityStatePin}
              </p>
              <a
                href={HOTEL_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-medium text-[#341F12] hover:text-[#70421C]"
              >
                Directions <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </TiltCard>
          </Reveal>

          {/* General Contact */}
          <Reveal delay={0.04}>
            <TiltCard className="bg-white border border-[#E4D8CA] p-7 space-y-3 h-full">
              <Phone className="w-5 h-5 text-[#70421C]" />
              <h2 className="font-serif text-2xl text-[#341F12]">General Contact</h2>
              <p className="text-sm text-[#685243] leading-relaxed">
                24/7 Front Desk & Switchboard for hotel guests and general hospitality queries.
              </p>
              <a
                href={`tel:${HOTEL_INFO.contact.generalTel}`}
                className="inline-block text-base font-medium text-[#341F12] hover:underline tabular-nums"
              >
                {HOTEL_INFO.contact.generalPhone}
              </a>
            </TiltCard>
          </Reveal>

          {/* Room Reservations */}
          <Reveal delay={0.08}>
            <TiltCard className="bg-white border border-[#E4D8CA] p-7 space-y-3 h-full">
              <Mail className="w-5 h-5 text-[#70421C]" />
              <h2 className="font-serif text-2xl text-[#341F12]">Room Reservations</h2>
              <div className="text-sm space-y-1.5 tabular-nums">
                <a
                  href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                  className="block font-medium text-[#341F12] hover:underline"
                >
                  {HOTEL_INFO.contact.reservationMobile}
                </a>
                <a
                  href={`tel:${HOTEL_INFO.contact.generalTel}`}
                  className="block text-[#685243] hover:text-[#341F12]"
                >
                  {HOTEL_INFO.contact.generalPhone}
                </a>
                <a
                  href={`mailto:${HOTEL_INFO.contact.reservationEmail}`}
                  className="block text-[#341F12] underline underline-offset-4 break-all"
                >
                  {HOTEL_INFO.contact.reservationEmail}
                </a>
              </div>
            </TiltCard>
          </Reveal>

          {/* Banquet Bookings */}
          <Reveal delay={0.12}>
            <TiltCard className="bg-white border border-[#E4D8CA] p-7 space-y-3 h-full">
              <Building className="w-5 h-5 text-[#70421C]" />
              <h2 className="font-serif text-2xl text-[#341F12]">Banquet Bookings</h2>
              <div className="text-sm space-y-1.5 tabular-nums">
                <a
                  href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                  className="block font-medium text-[#341F12] hover:underline"
                >
                  {HOTEL_INFO.contact.reservationMobile}
                </a>
                <a
                  href={`tel:${HOTEL_INFO.contact.generalTel}`}
                  className="block text-[#685243] hover:text-[#341F12]"
                >
                  {HOTEL_INFO.contact.generalPhone}
                </a>
                <a
                  href={`mailto:${HOTEL_INFO.contact.banquetEmail}`}
                  className="block text-[#341F12] underline underline-offset-4 break-all"
                >
                  {HOTEL_INFO.contact.banquetEmail}
                </a>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Separate Delhi Regional Sales Office Notice */}
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 mt-8">
          <div className="bg-[#F1EAE1] border border-[#E4D8CA] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#70421C] font-medium">
                {HOTEL_INFO.delhiSalesOffice.title} (Separate Corporate Office)
              </div>
              <p className="text-sm text-[#241811] mt-1">{HOTEL_INFO.delhiSalesOffice.address}</p>
            </div>
            <span className="text-xs text-[#685243]">{HOTEL_INFO.delhiSalesOffice.note}</span>
          </div>
        </div>
      </section>

      {/* Forms & Map */}
      <section className="py-16 sm:py-24 bg-[#F1EAE1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Interactive Tabbed Form */}
          <div className="lg:col-span-7 bg-[#FAF6F1] border border-[#E4D8CA] p-7 sm:p-10">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E4D8CA] mb-6">
              {(['General Contact', 'Reservation Enquiry', 'Banquet Enquiry'] as EnquiryTab[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setSubmitted(false);
                      setError('');
                    }}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab
                        ? 'bg-[#341F12] text-[#FAF6F1]'
                        : 'bg-white text-[#241811] border border-[#E4D8CA] hover:bg-[#F1EAE1]/60'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
                <h3 className="font-serif text-2xl text-[#341F12]">{activeTab} Submitted</h3>
                <p className="text-sm text-[#685243] max-w-md mx-auto">
                  Thank you, {name}. Your {activeTab.toLowerCase()} has been recorded in this
                  interface. For immediate assistance, please call{' '}
                  {HOTEL_INFO.contact.reservationMobile} or {HOTEL_INFO.contact.generalPhone}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-widest text-[#341F12] underline"
                >
                  Send Another Message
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium mb-1">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-medium mb-1">
                      Phone *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                </div>

                {activeTab === 'Reservation Enquiry' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="c-room" className="block text-xs font-medium mb-1">
                        Accommodation
                      </label>
                      <select
                        id="c-room"
                        value={roomCategory}
                        onChange={(e) => setRoomCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      >
                        {ROOMS.map((r) => (
                          <option key={r.slug} value={r.name}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-in" className="block text-xs font-medium mb-1">
                        Check-in
                      </label>
                      <input
                        id="c-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-out" className="block text-xs font-medium mb-1">
                        Check-out
                      </label>
                      <input
                        id="c-out"
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'Banquet Enquiry' && (
                  <div>
                    <label htmlFor="c-evdate" className="block text-xs font-medium mb-1">
                      Preferred Event Date
                    </label>
                    <input
                      id="c-evdate"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium mb-1">
                    Message / Enquiry Details
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How may our Lucknow hospitality team assist you?"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                >
                  Send {activeTab}
                </button>
              </form>
            )}
          </div>

          {/* Map & Directions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-[#FAF6F1] border border-[#E4D8CA] overflow-hidden flex-1 min-h-[340px]">
              <iframe
                title="Map of The Centrum Sushant Golf City Lucknow"
                src="https://www.openstreetmap.org/export/embed.html?bbox=80.9600%2C26.7650%2C81.0350%2C26.8150&layer=mapnik"
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
              />
            </div>
            <div className="bg-[#341F12] text-[#FAF6F1] p-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#D5B596]">Navigation</div>
                <div className="font-serif text-xl mt-0.5">Sushant Golf City, Lucknow</div>
              </div>
              <a
                href={HOTEL_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-wider font-medium hover:bg-[#D5B596] transition-colors whitespace-nowrap"
              >
                Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Careers & Hospitality Opportunities */}
      <section className="py-12 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Briefcase className="w-6 h-6 text-[#D5B596] shrink-0 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#D5B596]">
                Hospitality Careers
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl mt-1">
                Explore Career Opportunities at The Centrum
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF6F1]/75 mt-1">
                Build a rewarding career in five-star luxury hospitality with Anahita Hospitality
                LLP in Lucknow.
              </p>
            </div>
          </div>
          <a
            href={HOTEL_INFO.careersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF6F1] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D5B596] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            View Current Openings <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* You Said About Us */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="mb-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-1">
              You Said About Us
            </p>
            <h2 className="font-serif text-3xl text-[#341F12]">Unique Moments & Guest Reviews</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEDDING_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-white border border-[#E4D8CA] p-7 flex flex-col justify-between"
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

      {/* Hotel Information FAQ */}
      <section className="py-16 sm:py-20 bg-[#F1EAE1]">
        <div className="max-w-[920px] mx-auto px-6 sm:px-8">
          <div className="mb-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-1">
              Hotel Information FAQ
            </p>
            <h2 className="font-serif text-3xl text-[#341F12]">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
};
