import React, { createContext, useContext, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';

interface BookingContextValue {
  openBooking: (roomName?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
});

export const useBooking = () => useContext(BookingContext);

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openBooking = (roomName = '') => {
    setSelectedRoom(roomName);
    setBookingOpen(true);
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      <div className="min-h-screen flex flex-col bg-[#FAF6F1] text-[#241811] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#341F12] focus:text-[#FAF6F1] focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <Header onOpenBooking={() => openBooking()} />

        <main id="main-content" className="flex-1">
          <motion.div
            key={pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>

        <Footer onOpenBooking={() => openBooking()} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultRoom={selectedRoom}
        />

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-30 p-3 bg-[#341F12] text-[#FAF6F1] border border-[#D5B596]/40 shadow-lg hover:bg-[#1F1108] transition-colors focus-visible:outline-2 focus-visible:outline-[#D5B596]"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </BookingContext.Provider>
  );
};
