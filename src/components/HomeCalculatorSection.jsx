import React from 'react';
import TariffCalculator from './TariffCalculator';

export default function HomeCalculatorSection({ onSelectRoom }) {
  return (
    <section className="py-10 md:py-12 bg-[#EEF2F6] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <TariffCalculator onSelectRoomForBooking={onSelectRoom} />
      </div>
    </section>
  );
}
