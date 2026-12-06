import React, { createContext, useContext, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BookingModal } from '../components/BookingModal';
import { SmoothScrollProvider, useSmoothScroll } from '../lib/lenisContext';

interface BookingContextValue {
  openBooking: (roomName?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openBooking: () => {},
});

export const useBooking = () => useContext(BookingContext);

const LayoutShell: React.FC = () => {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openBooking = (roomName = '') => {
    setSelectedRoom(roomName);
    setBookingOpen(true);
  };

  const isHome = pathname === '/';

  return (
    <BookingContext.Provider value={{ openBooking }}>
      <div
        className={`min-h-screen flex flex-col overflow-x-clip ${
          isHome ? 'bg-[#0B0907] text-[#FAF6F1]' : 'bg-[#FAF6F1] text-[#241811]'
        }`}
      >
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
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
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
              transition={{ duration: 0.22 }}
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-30 p-3 bg-[#14100C] text-[#E5CFAF] border border-[#C49B66]/40 shadow-xl hover:bg-[#341F12] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#C49B66]"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </BookingContext.Provider>
  );
};

export const MainLayout: React.FC = () => {
  return (
    <SmoothScrollProvider>
      <LayoutShell />
    </SmoothScrollProvider>
  );
};
