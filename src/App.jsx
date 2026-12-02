import React, { useState, useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import ContactPage from './pages/ContactPage';
import BookingModal from './components/BookingModal';
import FloatingActions from './components/FloatingActions';
import BackToTop from './components/BackToTop';

// URL <-> Page mapping
const pathToPage = {
  '/': 'home',
  '/rooms': 'rooms',
  '/contact': 'contact',
};

const pageToPath = {
  home: '/',
  rooms: '/rooms',
  contact: '/contact',
};

const getPageFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return pathToPage[path] || 'home';
};

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromPath());
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] =
    useState('ac-room');

  // Page maathumbodhu URL-um maathum
  const navigate = (page) => {
    const path = pageToPath[page] || '/';
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setActivePage(page);
  };

  // Browser Back / Forward button handle panna
  useEffect(() => {
    const onPopState = () => setActivePage(getPageFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [activePage]);

  const handleOpenBooking = (roomId = 'ac-room') => {
    setSelectedRoomForBooking(roomId);
    setBookingModalOpen(true);
  };

  const handleSelectRoom = (roomId) => {
    setSelectedRoomForBooking(roomId);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-gold-500 selection:text-white">

      {/* Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={navigate}
        onOpenBooking={() => handleOpenBooking('ac-room')}
      />

      {/* Main Pages */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <HomePage
            setActivePage={navigate}
            onOpenBooking={() => handleOpenBooking('ac-room')}
            onSelectRoom={handleSelectRoom}
          />
        )}

        {activePage === 'rooms' && (
          <RoomsPage
            onSelectRoom={handleSelectRoom}
            onOpenBooking={() => handleOpenBooking('ac-room')}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            onOpenBooking={() => handleOpenBooking('ac-room')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActivePage={navigate}
        onOpenBooking={() => handleOpenBooking('ac-room')}
      />

      {/* Floating WhatsApp and Call Buttons */}
      <FloatingActions
        onOpenBooking={() => handleOpenBooking('ac-room')}
      />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultRoomId={selectedRoomForBooking}
      />

    </div>
  );
}