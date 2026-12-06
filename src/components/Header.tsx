import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { CentrumLogo } from './CentrumLogo';
import { DINING_VENUES, HOTEL_INFO, ROOMS } from '../data/hotelData';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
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

  useEffect(() => {
    if (!mobileOpen && !openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useTransparent = isHome && !scrolled && !mobileOpen;
  const useDarkScrolled = isHome && scrolled && !mobileOpen;

  const navTextClass =
    useTransparent || useDarkScrolled
      ? 'text-[#FAF6F1]/90 hover:text-[#E5CFAF]'
      : 'text-[#241811]/85 hover:text-[#341F12]';

  const activeClass = (path: string) => {
    const isActive =
      path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(path);
    if (!isActive) return '';
    return useTransparent || useDarkScrolled
      ? 'text-white underline underline-offset-8 decoration-[#C49B66]'
      : 'text-[#341F12] font-medium underline underline-offset-8 decoration-[#77553C]';
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        useTransparent
          ? 'bg-gradient-to-b from-[#0B0907]/85 via-[#0B0907]/40 to-transparent border-b border-white/10'
          : useDarkScrolled
            ? 'bg-[#0B0907]/90 backdrop-blur-md border-b border-[#C49B66]/20 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)]'
            : 'bg-[#FAF6F1]/95 backdrop-blur-md border-b border-[#E4D8CA] shadow-[0_6px_28px_-18px_rgba(31,17,8,0.22)]'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
        <Link to="/" aria-label="The Centrum Lucknow Home" className="shrink-0">
          <CentrumLogo variant={useTransparent || useDarkScrolled ? 'light' : 'dark'} />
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
              aria-expanded={openMenu === 'accommodation'}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${activeClass('/accommodation')}`}
            >
              Accommodation <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            <AnimatePresence>
              {openMenu === 'accommodation' && (
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-64 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dining Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('dining')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/dining"
              aria-expanded={openMenu === 'dining'}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${activeClass('/dining')}`}
            >
              Dining <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            <AnimatePresence>
              {openMenu === 'dining' && (
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-64 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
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
              aria-expanded={openMenu === 'events'}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                location.pathname.includes('weddings') ||
                location.pathname.includes('meetings') ||
                location.pathname === '/events' ||
                location.pathname === '/news' ||
                location.pathname.includes('experiences')
                  ? useTransparent || useDarkScrolled
                    ? 'text-white underline underline-offset-8 decoration-[#C49B66]'
                    : 'text-[#341F12] font-medium underline underline-offset-8 decoration-[#77553C]'
                  : ''
              }`}
            >
              Weddings & Events <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </Link>
            <AnimatePresence>
              {openMenu === 'events' && (
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full w-60 bg-[#FAF6F1] border border-[#E4D8CA] shadow-xl py-2 text-[#241811]"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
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
              useTransparent || useDarkScrolled
                ? 'bg-[#E5CFAF] text-[#0B0907] hover:bg-[#FAF6F1]'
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
              useTransparent || useDarkScrolled ? 'text-[#FAF6F1]' : 'text-[#341F12]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#FAF6F1] border-t border-[#E4D8CA] text-[#241811] max-h-[calc(100vh-4rem)] overflow-y-auto px-6 py-6 space-y-5 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <Link to="/" className="py-1.5 font-medium text-[#341F12] hover:text-[#70421C]">
                Home
              </Link>
              <Link to="/about-us" className="py-1.5 hover:text-[#70421C]">
                About Us
              </Link>
              <Link to="/accommodation" className="py-1.5 hover:text-[#70421C]">
                Accommodation
              </Link>
              <Link to="/dining" className="py-1.5 hover:text-[#70421C]">
                Dining
              </Link>
              <Link to="/wellness" className="py-1.5 hover:text-[#70421C]">
                Elysium Wellness
              </Link>
              <Link to="/amenities" className="py-1.5 hover:text-[#70421C]">
                Amenities
              </Link>
              <Link to="/weddings-celebrations" className="py-1.5 hover:text-[#70421C]">
                Weddings
              </Link>
              <Link to="/meetings-events" className="py-1.5 hover:text-[#70421C]">
                Corporate Events
              </Link>
              <Link to="/offers" className="py-1.5 hover:text-[#70421C]">
                Offers
              </Link>
              <Link to="/travel-guide" className="py-1.5 hover:text-[#70421C]">
                Travel Guide
              </Link>
              <Link to="/gallery" className="py-1.5 hover:text-[#70421C]">
                Gallery
              </Link>
              <Link to="/events" className="py-1.5 hover:text-[#70421C]">
                News & Events
              </Link>
              <Link to="/contact-us" className="py-1.5 hover:text-[#70421C]">
                Contact Us
              </Link>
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
                className="w-full py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108]"
              >
                Book a Stay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
