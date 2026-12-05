import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { CentrumLogo } from './CentrumLogo';
import { DINING_VENUES, HOTEL_INFO, ROOMS } from '../data/hotelData';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  const navTextClass = useTransparent
    ? 'text-[#FAF6F1]/90 hover:text-white'
    : 'text-[#241811]/80 hover:text-[#341F12]';

  const activeClass = (path: string) => {
    const isActive =
      path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(path);
    if (!isActive) return '';
    return useTransparent
      ? 'text-white underline underline-offset-8 decoration-[#D5B596]'
      : 'text-[#341F12] font-medium underline underline-offset-8 decoration-[#77553C]';
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        useTransparent
          ? 'bg-gradient-to-b from-[#1F1108]/70 to-transparent border-b border-white/10'
          : 'bg-[#FAF6F1]/95 backdrop-blur-md border-b border-[#E4D8CA]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
        <Link to="/" aria-label="The Centrum Lucknow Home" className="shrink-0">
          <CentrumLogo variant={useTransparent ? 'light' : 'dark'} />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] tracking-wide"
        >
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/')}`}
          >
            Home
          </Link>
          <Link
            to="/about-us"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/about-us')}`}
          >
            About Us
          </Link>

          {/* Accommodation Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('accommodation')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/accommodation"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${activeClass('/accommodation')}`}
            >
              Accommodation <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            {openMenu === 'accommodation' && (
              <div className="absolute left-0 top-full w-64 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]">
                <Link
                  to="/accommodation"
                  className="block px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#70421C] hover:bg-[#F1EAE1]"
                >
                  All Rooms & Suites
                </Link>
                <div className="my-1 border-t border-[#E4D8CA]" />
                {ROOMS.map((room) => (
                  <Link
                    key={room.slug}
                    to={`/accommodation/${room.slug}`}
                    className="flex items-center justify-between px-4 py-2 text-xs hover:bg-[#F1EAE1] transition-colors"
                  >
                    <span>{room.name}</span>
                    <span className="text-[11px] text-[#685243] tabular-nums">{room.area}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Dining Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('dining')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/dining"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${activeClass('/dining')}`}
            >
              Dining <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            {openMenu === 'dining' && (
              <div className="absolute left-0 top-full w-64 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]">
                <Link
                  to="/dining"
                  className="block px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#70421C] hover:bg-[#F1EAE1]"
                >
                  All Dining Venues
                </Link>
                <div className="my-1 border-t border-[#E4D8CA]" />
                {DINING_VENUES.map((venue) => (
                  <Link
                    key={venue.slug}
                    to={`/dining/${venue.slug}`}
                    className="block px-4 py-2 hover:bg-[#F1EAE1] transition-colors"
                  >
                    <div className="text-xs font-medium">{venue.name}</div>
                    <div className="text-[11px] text-[#685243]">{venue.subtitle}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/wellness"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/wellness')}`}
          >
            Wellness
          </Link>
          <Link
            to="/amenities"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/amenities')}`}
          >
            Amenities
          </Link>

          {/* Weddings & Events Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('events')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/weddings-celebrations"
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                location.pathname.includes('weddings') ||
                location.pathname.includes('meetings') ||
                location.pathname === '/events' ||
                location.pathname === '/news'
                  ? useTransparent
                    ? 'text-white underline underline-offset-8 decoration-[#D5B596]'
                    : 'text-[#341F12] font-medium underline underline-offset-8 decoration-[#77553C]'
                  : ''
              }`}
            >
              Weddings & Events <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            {openMenu === 'events' && (
              <div className="absolute left-0 top-full w-60 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]">
                <Link
                  to="/weddings-celebrations"
                  className="block px-4 py-2.5 text-xs hover:bg-[#F1EAE1]"
                >
                  Weddings & Celebrations
                </Link>
                <Link
                  to="/meetings-events"
                  className="block px-4 py-2.5 text-xs hover:bg-[#F1EAE1]"
                >
                  Meetings & Corporate Events
                </Link>
                <Link
                  to="/events"
                  className="block px-4 py-2.5 text-xs hover:bg-[#F1EAE1]"
                >
                  Hotel Events & News
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/offers"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/offers')}`}
          >
            Offers
          </Link>
          <Link
            to="/travel-guide"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/travel-guide')}`}
          >
            Travel Guide
          </Link>
          <Link
            to="/contact-us"
            className={`whitespace-nowrap shrink-0 transition-colors ${navTextClass} ${activeClass('/contact-us')}`}
          >
            Contact
          </Link>
        </nav>

        {/* Action & Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className={`px-4 sm:px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap shrink-0 transition-colors ${
              useTransparent
                ? 'bg-[#FAF6F1] text-[#341F12] hover:bg-[#F1EAE1]'
                : 'bg-[#341F12] text-[#FAF6F1] hover:bg-[#1F1108]'
            }`}
          >
            Book a Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden p-2 transition-colors ${
              useTransparent ? 'text-[#FAF6F1]' : 'text-[#341F12]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#FAF6F1] border-t border-[#E4D8CA] text-[#241811] max-h-[calc(100vh-4rem)] overflow-y-auto px-6 py-6 space-y-5">
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <Link to="/" className="py-1.5 font-medium text-[#341F12]">Home</Link>
            <Link to="/about-us" className="py-1.5">About Us</Link>
            <Link to="/accommodation" className="py-1.5">Accommodation</Link>
            <Link to="/dining" className="py-1.5">Dining</Link>
            <Link to="/wellness" className="py-1.5">Elysium Wellness</Link>
            <Link to="/amenities" className="py-1.5">Amenities</Link>
            <Link to="/weddings-celebrations" className="py-1.5">Weddings</Link>
            <Link to="/meetings-events" className="py-1.5">Corporate Events</Link>
            <Link to="/offers" className="py-1.5">Offers</Link>
            <Link to="/travel-guide" className="py-1.5">Travel Guide</Link>
            <Link to="/gallery" className="py-1.5">Gallery</Link>
            <Link to="/events" className="py-1.5">News & Events</Link>
            <Link to="/contact-us" className="py-1.5">Contact Us</Link>
          </div>

          <div className="pt-4 border-t border-[#E4D8CA] flex flex-col gap-3">
            <a
              href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
              className="inline-flex items-center gap-2 text-xs text-[#341F12] font-medium"
            >
              <Phone className="w-3.5 h-3.5" /> Reservations: {HOTEL_INFO.contact.reservationMobile}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium"
            >
              Book a Stay
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
