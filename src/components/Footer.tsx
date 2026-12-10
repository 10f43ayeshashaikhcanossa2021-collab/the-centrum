import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { CentrumLogo } from './CentrumLogo';
import { FingerprintMark } from './FingerprintBackdrop';
import { HOTEL_INFO, IMAGES } from '../data/hotelData';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onOpenBooking?: () => void;
}

const FOOTER_NAV_LINKS = [
  { label: 'Dining', to: '/dining' },
  { label: 'Accommodation', to: '/accommodation' },
  { label: 'Events', to: '/events' },
  { label: 'Corporate Events', to: '/meetings-events' },
  { label: 'Weddings', to: '/weddings-celebrations' },
  { label: 'Wellness', to: '/wellness' },
  { label: 'Amenities', to: '/amenities' },
  { label: 'About', to: '/about-us' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact-us' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const { pathname } = useLocation();
  const footerRef = useRef<HTMLElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [feedback, setFeedback] = useState('');

  // Theatrical parting curtain reveal synchronized to footer scroll arrival
  useEffect(() => {
    const footerEl = footerRef.current;
    const leftEl = leftCurtainRef.current;
    const rightEl = rightCurtainRef.current;
    if (!footerEl || !leftEl || !rightEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([leftEl, rightEl], { autoAlpha: 0, xPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(leftEl, { xPercent: 0, scaleX: 1, autoAlpha: 1 });
      gsap.set(rightEl, { xPercent: 0, scaleX: 1, autoAlpha: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerEl,
          start: 'top 96%',
          end: 'center 68%',
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        leftEl,
        {
          xPercent: -102,
          scaleX: 0.86,
          ease: 'power2.inOut',
          force3D: true,
        },
        0
      ).to(
        rightEl,
        {
          xPercent: 102,
          scaleX: 0.86,
          ease: 'power2.inOut',
          force3D: true,
        },
        0
      );
    }, footerRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('subscribed');
    setFeedback(
      `Thank you (${trimmed}). You will receive curated updates on dining seasons and events at The Centrum.`
    );
    setEmail('');
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#0B0907] text-[#FAF6F1] border-t border-[#C49B66]/25 sm:min-h-[78svh] flex flex-col justify-between"
    >
      {/* Full-bleed genuine Centrum Dining photography backdrop */}
      <img
        src={IMAGES.plumDining}
        alt="Plum fine dining restaurant at The Centrum, Lucknow"
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-70"
      />

      {/* Measured atmospheric dark scrims for razor-sharp typography over photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0907]/75 via-[#0B0907]/58 to-[#0B0907]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,9,7,0.42)_0%,rgba(11,9,7,0.82)_100%)]"
      />

      {/* Subtle signature Centrum fingerprints tucked cleanly on obsidian edges */}
      <FingerprintMark
        variant={2}
        surface="dark"
        rotation={16}
        parallaxY={0}
        opacityClassName="opacity-[0.12]"
        className="absolute -left-20 -top-14 w-60 h-72 sm:w-72 sm:h-[346px] z-[1]"
      />
      <FingerprintMark
        variant={5}
        surface="dark"
        rotation={-14}
        parallaxY={0}
        opacityClassName="opacity-[0.12]"
        className="absolute -right-20 bottom-12 w-64 h-80 sm:w-80 sm:h-[384px] z-[1]"
      />

      {/* Footer Content Canvas */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-10 pt-10 sm:pt-20 pb-6 sm:pb-8 flex-1 flex flex-col justify-between gap-8 sm:gap-14">
        {/* Top Row: Brand Mark & Quick Booking Actions */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Link to="/" aria-label="The Centrum Lucknow Home">
            <CentrumLogo variant="light" />
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            {onOpenBooking && (
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-5 py-2.5 border border-[#E5CFAF]/60 bg-[#0B0907]/50 text-[#FAF6F1] text-[11px] uppercase tracking-[0.22em] hover:bg-[#E5CFAF] hover:text-[#0B0907] transition-colors whitespace-nowrap"
              >
                Make a Reservation
              </button>
            )}
            <a
              href={HOTEL_INFO.bookingEngineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E5CFAF] hover:text-white transition-colors whitespace-nowrap"
            >
              Book Live <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Centerpiece: Large Serif Events & News Invitation + Single-Line Email Input */}
        <div className="max-w-4xl w-full mx-auto text-center my-auto py-4">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal uppercase tracking-[0.04em] leading-[1.12] text-[#FAF6F1] [text-shadow:0_2px_20px_rgba(11,9,7,0.85)]">
            Be the First to Know About Our Events and News
          </h2>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="mt-7 sm:mt-12 max-w-2xl mx-auto text-left"
          >
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address for Centrum Lucknow events and dining news
            </label>

            <div className="flex items-center justify-between gap-4 border-b border-white/80 focus-within:border-[#E5CFAF] pb-3 transition-colors">
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') {
                    setStatus('idle');
                    setFeedback('');
                  }
                }}
                placeholder="Your email here"
                aria-invalid={status === 'error'}
                className="w-full bg-transparent text-sm sm:text-base text-[#FAF6F1] placeholder:text-[#FAF6F1]/75 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe for events and news"
                className="shrink-0 group p-1 text-[#FAF6F1] hover:text-[#E5CFAF] transition-colors cursor-pointer"
              >
                <svg
                  width="54"
                  height="22"
                  viewBox="0 0 54 22"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  <line x1="0" y1="11" x2="50" y2="11" stroke="currentColor" strokeWidth="1.4" />
                  <polyline
                    points="41,2 51,11 41,20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </button>
            </div>

            {feedback && (
              <p
                role="status"
                className={`mt-3 text-xs flex items-center gap-2 ${
                  status === 'error' ? 'text-[#FCA5A5]' : 'text-[#E5CFAF]'
                }`}
              >
                {status === 'subscribed' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>

        {/* Lower Section: Address Left, Socials Right, Horizontal Navigation Row & Legal Strip */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            {/* Lucknow Property Contact Block */}
            <div className="space-y-1.5 text-sm text-[#FAF6F1]/90 [text-shadow:0_1px_10px_rgba(11,9,7,0.85)]">
              <p className="text-base sm:text-lg font-medium uppercase tracking-[0.14em] text-[#FAF6F1]">
                Lucknow · Sushant Golf City
              </p>
              <p className="tabular-nums text-sm">
                <a href={`tel:${HOTEL_INFO.contact.generalTel}`} className="hover:text-[#E5CFAF] transition-colors">
                  {HOTEL_INFO.contact.generalPhone}
                </a>
                <span aria-hidden="true" className="mx-2 text-white/40">/</span>
                <a
                  href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                  className="hover:text-[#E5CFAF] transition-colors"
                >
                  {HOTEL_INFO.contact.reservationMobile}
                </a>
              </p>
              <p className="text-sm text-[#FAF6F1]/85">
                {HOTEL_INFO.address.line2}, {HOTEL_INFO.address.cityStatePin}
              </p>
              <p className="text-xs text-[#E5CFAF]/90 pt-0.5">
                <a
                  href={`mailto:${HOTEL_INFO.contact.reservationEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {HOTEL_INFO.contact.reservationEmail}
                </a>
                <span aria-hidden="true" className="mx-2 text-white/40">·</span>
                <a
                  href={`mailto:${HOTEL_INFO.contact.banquetEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {HOTEL_INFO.contact.banquetEmail}
                </a>
              </p>
            </div>

            {/* Social & Regional Office Info */}
            <div className="md:text-right space-y-2">
              <div className="flex flex-wrap md:justify-end items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#FAF6F1]/80">
                <a
                  href={HOTEL_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
                >
                  Instagram
                </a>
                <a
                  href={HOTEL_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
                >
                  Facebook
                </a>
                <a
                  href={HOTEL_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
                >
                  LinkedIn
                </a>
                <a
                  href={HOTEL_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
                >
                  YouTube
                </a>
              </div>
              <p className="text-[11px] text-[#FAF6F1]/65 max-w-md md:ml-auto leading-relaxed">
                {HOTEL_INFO.certification}
              </p>
            </div>
          </div>

          {/* Centered Horizontal Uppercase Site Navigation Row */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3 pt-2"
          >
            {FOOTER_NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-[11px] sm:text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-colors pb-1 ${
                    isActive
                      ? 'text-[#E5CFAF] border-b border-[#E5CFAF]'
                      : 'text-[#FAF6F1]/90 hover:text-[#E5CFAF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={HOTEL_INFO.careersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#FAF6F1]/90 hover:text-[#E5CFAF] transition-colors whitespace-nowrap pb-1"
            >
              Careers
            </a>
          </nav>

          {/* Bottom Legal Hairline Strip */}
          <div className="pt-5 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#FAF6F1]/75">
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} The Centrum, Lucknow · {HOTEL_INFO.entityName} · All
              Rights Reserved
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link
                to="/privacy-policy"
                className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-and-conditions"
                className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
              >
                Terms & Conditions
              </Link>
              <Link
                to="/refund-policy"
                className="hover:text-[#E5CFAF] transition-colors whitespace-nowrap"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Theatrical Pleated Champagne-Gold Curtains (Part Left & Right on Scroll) */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 origin-left will-change-transform bg-[#9A743B] [background-image:repeating-linear-gradient(90deg,#5C411A_0px,#A67C3D_22px,#E2C285_44px,#715223_68px,#C49B66_92px)] shadow-[14px_0_40px_rgba(0,0,0,0.75)] border-r border-[#F3DFB8]/55"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F1507]/50 via-transparent to-[#1F1507]/60" />
      </div>

      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20 origin-right will-change-transform bg-[#9A743B] [background-image:repeating-linear-gradient(90deg,#C49B66_0px,#715223_24px,#E2C285_48px,#A67C3D_70px,#5C411A_92px)] shadow-[-14px_0_40px_rgba(0,0,0,0.75)] border-l border-[#F3DFB8]/55"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F1507]/50 via-transparent to-[#1F1507]/60" />
      </div>
    </footer>
  );
};
