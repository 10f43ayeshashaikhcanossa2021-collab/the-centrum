import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

export const MeetingsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Meetings & Corporate Events – The Centrum, Lucknow',
    description:
      'Host corporate meetings, conferences, executive summits, and business functions at The Centrum in Sushant Golf City, Lucknow.',
  });

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Corporate Conference');
  const [preferredDate, setPreferredDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [requirements, setRequirements] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !company.trim() || !email.trim() || !phone.trim() || !preferredDate) {
      setError('Please complete your name, company, email, phone number, and preferred date.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-3">
            Business & Conferences
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-3xl leading-[1.08]">
            Meetings & Corporate Events
          </h1>
          <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
            Seamless hospitality for executive board meetings, leadership offsites, conferences,
            and formal social functions in Sushant Golf City, Lucknow.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.corporateBanquet}
              alt="Quantum Banquet Hall and Corporate Conference Venue at The Centrum, Lucknow"
              className="aspect-[16/10] border border-[#E4D8CA]"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              Focused Environments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Banquet Halls & Outdoor Business Possibilities
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              The Centrum accommodates formal corporate conferences, executive board gatherings,
              product showcases, and networking dinners across adaptable indoor banquet rooms and
              open-air lawns.
            </p>
            <p className="text-sm text-[#685243] leading-relaxed">
              With 162 rooms and suites on-site, high-speed Wi-Fi across the property, and curated
              banquet catering from Plum and Dum, multi-day residential conferences operate
              smoothly under one roof. Exact hall specifications and seating configurations are
              shared upon enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F1EAE1] border-t border-[#E4D8CA]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8 bg-[#FAF6F1] border border-[#E4D8CA] p-8 sm:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E4D8CA] mb-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
                Dedicated Event Support
              </p>
              <h2 className="font-serif text-3xl text-[#341F12]">Corporate Event Enquiry Form</h2>
            </div>
            <div className="text-xs text-[#685243] space-y-1">
              <a
                href={`mailto:${HOTEL_INFO.contact.banquetEmail}`}
                className="flex items-center gap-1.5 text-[#341F12] font-medium hover:underline"
              >
                <Mail className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.banquetEmail}
              </a>
              <a
                href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                className="flex items-center gap-1.5 text-[#341F12] font-medium hover:underline"
              >
                <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.reservationMobile}
              </a>
            </div>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
              <h3 className="font-serif text-2xl text-[#341F12]">Corporate Enquiry Prepared</h3>
              <p className="text-sm text-[#685243] max-w-lg mx-auto">
                Thank you, {name} ({company}). Your enquiry for {eventType} on {preferredDate} has
                been recorded. Please contact {HOTEL_INFO.contact.banquetEmail} for live hall
                availability and bespoke corporate proposals.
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
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                  <label htmlFor="corp-name" className="block text-xs font-medium mb-1">
                    Contact Name *
                  </label>
                  <input
                    id="corp-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="corp-company" className="block text-xs font-medium mb-1">
                    Company / Organization *
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corp-email" className="block text-xs font-medium mb-1">
                    Email Address *
                  </label>
                  <input
                    id="corp-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="corp-phone" className="block text-xs font-medium mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="corp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="corp-type" className="block text-xs font-medium mb-1">
                    Event Type
                  </label>
                  <select
                    id="corp-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  >
                    <option>Corporate Conference</option>
                    <option>Executive Board Meeting</option>
                    <option>Residential Offsite</option>
                    <option>Product Launch / Seminar</option>
                    <option>Corporate Gala Dinner</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="corp-date" className="block text-xs font-medium mb-1">
                    Preferred Date *
                  </label>
                  <input
                    id="corp-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="corp-guests" className="block text-xs font-medium mb-1">
                    Estimated Guest Count
                  </label>
                  <input
                    id="corp-guests"
                    type="number"
                    min="1"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="corp-req" className="block text-xs font-medium mb-1">
                  Event Requirements
                </label>
                <textarea
                  id="corp-req"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Audio-visual setup, breakout sessions, meal preferences, residential rooms..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Submit Corporate Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
