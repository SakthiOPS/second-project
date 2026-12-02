import React from 'react';
import TariffCalculator from './TariffCalculator';

export default function RoomsCalculatorSection({ onSelectRoom }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <TariffCalculator onSelectRoomForBooking={onSelectRoom} />
    </section>
  );
}
