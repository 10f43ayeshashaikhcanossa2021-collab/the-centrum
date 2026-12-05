import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  CORPORATE_TESTIMONIALS,
  HOTEL_INFO,
  IMAGES,
  VENUE_CAPACITIES,
} from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export const MeetingsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Meetings & Corporate Events – The Centrum, Lucknow',
    description:
      'Host conferences in The Fulcrum Ballroom (6,500 sq. ft., 32 ft ceiling, 450 theatre pax), The Forum Ballroom, Optimum Hall, and 4 Quantum executive boardrooms at The Centrum, Lucknow.',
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
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Business & Conferences"
        title="Meetings, Conferences & Quantum Boardrooms"
        description="Seamless corporate hospitality anchored by The Fulcrum (6,500 sq. ft. / 32 ft high ceiling), The Forum (6,200 sq. ft.), Optimum Hall, and four high-tech Quantum business boardrooms in Sushant Golf City, Lucknow."
        breadcrumb={[{ label: 'Corporate Events' }]}
      />

      {/* Flagship Conference Spaces */}
      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <EditorialImage
                src={IMAGES.fulcrumHall}
                alt="The Fulcrum Banquet Hall at The Centrum, Lucknow"
                className="aspect-[16/10] border border-[#E4D8CA]"
                priority
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] tabular-nums">
                6,500 sq. ft. · 32 ft Ceiling Height
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                Fulcrum: The Pinnacle of Corporate Elegance
              </h2>
              <p className="text-base text-[#685243] leading-relaxed">
                Fulcrum, our signature air-conditioned banquet hall (68' × 69'), spans 6,500 sq. ft.
                with a 32-foot ceiling and 1,880 sq. ft. pre-function foyer—comfortably seating up
                to 450 guests in theatre style, 210 in clusters, or 550 for formal receptions.
              </p>
              <p className="text-sm text-[#685243] leading-relaxed">
                Alongside The Forum Ballroom (6,200 sq. ft.) and Optimum Multipurpose Hall (2,000
                sq. ft.), state-of-the-art audiovisual systems and gourmet catering from Plum and
                Dum support flagship launches, seminars, and residential offsites.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
                Business Centre · 4 Boardrooms
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
                Quantum Boardrooms
              </h2>
              <p className="text-base text-[#685243] leading-relaxed">
                Quantum is The Centrum’s dedicated business centre—comprising four versatile,
                technology-enabled meeting boardrooms engineered for uninterrupted strategy sessions,
                leadership reviews, and private networking.
              </p>
              <p className="text-sm text-[#685243] leading-relaxed">
                Paired with 162 rooms, 30 suites, and 10 private villas, executives transition
                effortlessly from high-focus daytime sessions to twilight rooftop hospitality at
                Pendulum Bar.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
              <EditorialImage
                src={IMAGES.quantumBoardroom}
                alt="Quantum executive boardroom at The Centrum, Lucknow"
                className="aspect-[16/10] border border-[#E4D8CA]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Conference Capacity Matrix */}
      <section className="py-16 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 space-y-8">
          <Reveal>
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
              Venue Specifications
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#341F12]">
              Indoor Hall & Business Centre Capacities
            </h2>
          </Reveal>

          <div className="overflow-x-auto bg-[#FAF6F1] border border-[#E4D8CA]">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#E4D8CA] bg-[#341F12] text-[#FAF6F1] text-[11px] uppercase tracking-wider">
                  <th className="py-4 px-4 font-medium">Venue</th>
                  <th className="py-4 px-4 font-medium">Dimensions / Format</th>
                  <th className="py-4 px-4 font-medium">Area / PFA</th>
                  <th className="py-4 px-4 font-medium">Theatre</th>
                  <th className="py-4 px-4 font-medium">U-Shape</th>
                  <th className="py-4 px-4 font-medium">Cluster</th>
                  <th className="py-4 px-4 font-medium">Reception</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4D8CA] text-xs">
                {VENUE_CAPACITIES.filter((v) => v.category !== 'Outdoor Lawn').map((v) => (
                  <tr key={v.name} className="hover:bg-[#F1EAE1]/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-serif text-lg text-[#341F12]">{v.name}</div>
                      <div className="text-[11px] text-[#70421C]">{v.heightFt}</div>
                    </td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{v.dimensions}</td>
                    <td className="py-4 px-4 tabular-nums text-[#685243]">
                      <span className="font-medium text-[#341F12]">{v.areaSqFt}</span> ·{' '}
                      {v.preFunctionSqFt}
                    </td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{v.theatrePax}</td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{v.uShapePax}</td>
                    <td className="py-4 px-4 tabular-nums text-[#241811]">{v.clusterPax}</td>
                    <td className="py-4 px-4 tabular-nums font-medium text-[#341F12]">
                      {v.receptionPax}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Corporate Testimonials */}
      <section className="py-16 bg-[#FAF6F1] border-b border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="mb-8">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-1">
              You Said About Us
            </p>
            <h2 className="font-serif text-3xl text-[#341F12]">Corporate & Event Feedback</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORPORATE_TESTIMONIALS.map((item) => (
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
                className="flex items-center gap-1.5 text-[#341F12] font-medium hover:underline tabular-nums"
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
                  placeholder="Preferred space (Fulcrum Ballroom, Forum, Optimum, Quantum Boardrooms), AV setup, meal preferences, residential rooms..."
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
