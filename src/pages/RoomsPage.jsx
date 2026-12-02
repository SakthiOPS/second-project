import React from 'react';
import RoomsHero from '../components/RoomsHero';
import RoomsListSection from '../components/RoomsListSection';
import RoomsCalculatorSection from '../components/RoomsCalculatorSection';
import usePageTitle from '../hooks/usePageTitle';

export default function RoomsPage({ onSelectRoom, onOpenBooking }) {
  usePageTitle('Rooms | PRS 5 Residency');

  return (
    <div className="pt-0 pb-16 space-y-16 bg-slate-50">
      {/* 1. Header Banner */}
      <RoomsHero />

      {/* 2. Filter Tabs & Detailed Room Cards */}
      <RoomsListSection onSelectRoom={onSelectRoom} onOpenBooking={onOpenBooking} />

      {/* 3. Interactive Tariff Calculator */}
      <RoomsCalculatorSection onSelectRoom={onSelectRoom} />
    </div>
  );
}