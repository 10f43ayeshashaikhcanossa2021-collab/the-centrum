import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, Phone, ExternalLink, CheckCircle2, Calendar, AlertCircle } from 'lucide-react';
import { HOTEL_INFO, ROOMS } from '../data/hotelData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRoom?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultRoom = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsCount, setRoomsCount] = useState(1);
  const [preferredRoom, setPreferredRoom] = useState(defaultRoom || ROOMS[0].name);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultRoom) {
      setPreferredRoom(defaultRoom);
    }
  }, [defaultRoom]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const stayNights = (() => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return diff > 0 ? Math.round(diff / 86400000) : 0;
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after the check-in date.');
      return;
    }
    if (!guestName.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in your name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) resetAndClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1108]/80 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#FAF6F1] border border-[#E4D8CA] shadow-2xl my-8"
          >
            <div className="flex items-start justify-between px-6 py-5 border-b border-[#E4D8CA] bg-[#341F12] text-[#FAF6F1]">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#D5B596]">
                  Reservation Enquiry · Sushant Golf City
                </p>
                <h2 id="booking-modal-title" className="font-serif text-2xl sm:text-3xl mt-1">
                  Book Your Stay at The Centrum
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close reservation modal"
                className="p-2 text-[#FAF6F1]/80 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#D5B596]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {submitted ? (
                <div className="py-6 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#341F12] mx-auto" strokeWidth={1.5} />
                  <div>
                    <h3 className="font-serif text-2xl text-[#341F12]">
                      Reservation Enquiry Recorded
                    </h3>
                    <p className="text-sm text-[#685243] mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-medium text-[#241811]">{guestName}</span>. Your stay
                      enquiry for <span className="font-medium text-[#241811]">{preferredRoom}</span>{' '}
                      ({checkIn} to {checkOut} · {stayNights} {stayNights === 1 ? 'night' : 'nights'}) has been prepared. Because this showcase is not
                      connected to a live reservation server, no booking is confirmed yet.
                    </p>
                  </div>
                  <div className="bg-[#F1EAE1] border border-[#E4D8CA] p-4 text-left text-xs text-[#685243] space-y-2">
                    <p className="font-medium text-[#341F12]">
                      Complete your live booking directly with The Centrum:
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={HOTEL_INFO.bookingEngineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#341F12] text-[#FAF6F1] text-xs font-medium hover:bg-[#1F1108] transition-colors"
                      >
                        Official Booking Portal <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#341F12] text-[#341F12] text-xs font-medium hover:bg-[#341F12]/5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.reservationMobile}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-6 py-2.5 border border-[#E4D8CA] text-xs uppercase tracking-widest text-[#241811] hover:bg-[#F1EAE1] transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="bg-[#F1EAE1] border border-[#E4D8CA] px-4 py-3 text-xs text-[#685243] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span>
                      Standard Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}.
                      Book direct for Best Price & Zero Hidden Fees.
                    </span>
                    <a
                      href={HOTEL_INFO.bookingEngineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#341F12] font-medium underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Check Live Rates <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 text-red-900 text-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-checkin" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Check-in Date *
                      </label>
                      <input
                        id="modal-checkin"
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label htmlFor="modal-checkout" className="block text-xs font-medium text-[#241811]">
                          Check-out Date *
                        </label>
                        {stayNights > 0 && (
                          <span className="text-[11px] text-[#70421C] tabular-nums">
                            {stayNights} {stayNights === 1 ? 'Night' : 'Nights'}
                          </span>
                        )}
                      </div>
                      <input
                        id="modal-checkout"
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="modal-adults" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Adults
                      </label>
                      <select
                        id="modal-adults"
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="modal-children" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Children
                      </label>
                      <select
                        id="modal-children"
                        value={children}
                        onChange={(e) => setChildren(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      >
                        {[0, 1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="modal-rooms" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Rooms
                      </label>
                      <select
                        id="modal-rooms"
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full px-3 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-category" className="block text-xs font-medium text-[#241811] mb-1.5">
                      Preferred Accommodation
                    </label>
                    <select
                      id="modal-category"
                      value={preferredRoom}
                      onChange={(e) => setPreferredRoom(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                    >
                      {ROOMS.map((room) => (
                        <option key={room.slug} value={room.name}>
                          {room.name} ({room.area})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="modal-name" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Guest Name *
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Full name"
                        required
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-email" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        required
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-phone" className="block text-xs font-medium text-[#241811] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91"
                        required
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-requests" className="block text-xs font-medium text-[#241811] mb-1.5">
                      Special Requests
                    </label>
                    <textarea
                      id="modal-requests"
                      rows={2}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Airport transfer, celebration setup, dietary preferences..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#E4D8CA] text-sm text-[#241811] focus:outline-none focus:border-[#341F12]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E4D8CA]">
                    <div className="text-xs text-[#685243]">
                      Direct Desk:{' '}
                      <a
                        href={`tel:${HOTEL_INFO.contact.reservationMobileTel}`}
                        className="text-[#341F12] font-medium hover:underline"
                      >
                        {HOTEL_INFO.contact.reservationMobile}
                      </a>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5" /> Submit Stay Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
