import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import FeaturedRoomsSection from '../components/FeaturedRoomsSection';
import HomeCalculatorSection from '../components/HomeCalculatorSection';
import AmenitiesSection from '../components/AmenitiesSection';
import KamalalayamGuide from '../components/KamalalayamGuide';
import usePageTitle from '../hooks/usePageTitle';

export default function HomePage({ setActivePage, onOpenBooking, onSelectRoom }) {
  usePageTitle('Home | PRS 5 Residency');

  return (
    <div className="space-y-0 bg-slate-50">
      {/* 1. Luxury Hero Section */}
      <Hero onOpenBooking={onOpenBooking} setActivePage={setActivePage} />

      {/* 2. Modern About Section (Matching Reference Image) */}
      <AboutSection onOpenBooking={onOpenBooking} setActivePage={setActivePage} />

      {/* 3. Featured Rooms & Tariff Showcase */}
      <FeaturedRoomsSection setActivePage={setActivePage} onSelectRoom={onSelectRoom} />

      {/* 4. Interactive Tariff Calculator */}
      <HomeCalculatorSection onSelectRoom={onSelectRoom} />

      {/* 5. Facilities & Amenities */}
      <AmenitiesSection />

      {/* 6. Kamalalayam Lake & Tiruvarur Guide */}
      <KamalalayamGuide />
    </div>
  );
}