import React, { createContext, useContext, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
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
        <Header onOpenBooking={() => openBooking()} />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          defaultRoom={selectedRoom}
        />

        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-30 p-3 bg-[#341F12] text-[#FAF6F1] border border-[#D5B596]/40 shadow-lg hover:bg-[#1F1108] transition-colors focus-visible:outline-2 focus-visible:outline-[#D5B596]"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </BookingContext.Provider>
  );
};
