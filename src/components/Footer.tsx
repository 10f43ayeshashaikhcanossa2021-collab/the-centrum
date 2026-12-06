import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { CentrumLogo } from './CentrumLogo';
import { FingerprintMark } from './FingerprintBackdrop';
import { DINING_VENUES, HOTEL_INFO, ROOMS } from '../data/hotelData';

interface FooterProps {
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="relative overflow-hidden bg-[#0B0907] text-[#FAF6F1] border-t border-[#C49B66]/20">
      <FingerprintMark
        variant={2}
        surface="dark"
        rotation={16}
        parallaxY={0}
        className="absolute -left-20 -top-14 w-60 h-72 sm:w-72 sm:h-[346px]"
      />
      <FingerprintMark
        variant={12}
        surface="dark"
        rotation={-10}
        parallaxY={0}
        opacityClassName="opacity-[0.15]"
        className="hidden lg:block absolute left-[46%] top-10 w-56 h-68"
      />
      <FingerprintMark
        variant={5}
        surface="dark"
        rotation={-14}
        parallaxY={0}
        className="absolute -right-20 -bottom-16 w-64 h-80 sm:w-80 sm:h-[384px]"
      />
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="The Centrum Lucknow">
              <CentrumLogo variant="light" showLocation />
            </Link>
            <p className="text-sm text-[#FAF6F1]/75 leading-relaxed max-w-sm">
              A contemporary five-star luxury hotel and resort in Sushant Golf City, Lucknow,
              offering 162 rooms, suites, and villas, refined dining, Elysium Wellness Centre,
              and expansive celebratory grounds.
            </p>
            <p className="text-xs text-[#D5B596] leading-relaxed max-w-sm">
              {HOTEL_INFO.certification}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs tracking-wider uppercase text-[#FAF6F1]/80">
              {onOpenBooking && (
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-[#FAF6F1] underline underline-offset-4 decoration-[#D5B596] hover:text-[#D5B596] transition-colors uppercase"
                >
                  Stay Enquiry
                </button>
              )}
              <a
                href={HOTEL_INFO.bookingEngineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D5B596] hover:text-white transition-colors"
              >
                Book Live <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={HOTEL_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5B596] transition-colors"
              >
                Instagram
              </a>
              <a
                href={HOTEL_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5B596] transition-colors"
              >
                Facebook
              </a>
              <a
                href={HOTEL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5B596] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={HOTEL_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5B596] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D5B596] font-sans font-medium">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F1]/75">
              <li><Link to="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/wellness" className="hover:text-white transition-colors">Elysium Wellness</Link></li>
              <li><Link to="/amenities" className="hover:text-white transition-colors">Amenities</Link></li>
              <li><Link to="/weddings-celebrations" className="hover:text-white transition-colors">Weddings</Link></li>
              <li><Link to="/meetings-events" className="hover:text-white transition-colors">Corporate Events</Link></li>
              <li><Link to="/offers" className="hover:text-white transition-colors">Offers</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Experiences & Events</Link></li>
              <li><Link to="/travel-guide" className="hover:text-white transition-colors">Lucknow Guide</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li>
                <a
                  href={HOTEL_INFO.careersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Accommodation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D5B596] font-sans font-medium">
              Accommodation & Dining
            </h3>
            <div className="grid grid-cols-1 gap-2 text-sm text-[#FAF6F1]/75">
              {ROOMS.map((room) => (
                <Link
                  key={room.slug}
                  to={`/accommodation/${room.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {room.name}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-white/10 space-y-2">
                {DINING_VENUES.map((venue) => (
                  <Link
                    key={venue.slug}
                    to={`/dining/${venue.slug}`}
                    className="block hover:text-white transition-colors"
                  >
                    {venue.name} · {venue.subtitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D5B596] font-sans font-medium">
              Contact Lucknow
            </h3>
            <div className="space-y-3 text-sm text-[#FAF6F1]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D5B596] shrink-0 mt-1" />
                <p className="leading-relaxed text-xs">
                  {HOTEL_INFO.address.line1},<br />
                  {HOTEL_INFO.address.line2},<br />
                  {HOTEL_INFO.address.cityStatePin}
                </p>
              </div>
              <div className="flex items-center gap-2.5 text-xs tabular-nums">
                <Phone className="w-4 h-4 text-[#D5B596] shrink-0" />
                <div className="space-x-2">
                  <a href={`tel:${HOTEL_INFO.contact.generalTel}`} className="hover:text-white">
                    {HOTEL_INFO.contact.generalPhone}
                  </a>
                  <span aria-hidden="true">/</span>
                  <a href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`} className="hover:text-white">
                    {HOTEL_INFO.contact.reservationMobile}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs">
                <Mail className="w-4 h-4 text-[#D5B596] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${HOTEL_INFO.contact.reservationEmail}`}
                    className="block hover:text-white"
                  >
                    {HOTEL_INFO.contact.reservationEmail}
                  </a>
                  <a
                    href={`mailto:${HOTEL_INFO.contact.banquetEmail}`}
                    className="block hover:text-white"
                  >
                    {HOTEL_INFO.contact.banquetEmail}
                  </a>
                </div>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] text-[#FAF6F1]/65 leading-relaxed">
                <span className="text-[#D5B596] block uppercase tracking-wider mb-0.5">
                  {HOTEL_INFO.delhiSalesOffice.title}
                </span>
                {HOTEL_INFO.delhiSalesOffice.address}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF6F1]/60">
          <p>© {new Date().getFullYear()} The Centrum, Lucknow · Anahita Hospitality LLP.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
