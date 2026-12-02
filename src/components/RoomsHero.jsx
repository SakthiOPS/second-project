import React from 'react';
import { BedDouble, Clock } from 'lucide-react';

export default function RoomsHero() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden border-b border-gold-500/30">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1920&q=80"
          alt="PRS 5 Residency Rooms"
          className="w-full h-full object-cover object-center filter brightness-90 scale-105"
        />
        {/* Multi-layer Dark Gradient & Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-900/85 to-navy-950/95 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-radial-gold opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          <BedDouble className="w-3.5 h-3.5 text-gold-400" />
          <span>Room Tariff & Accommodation</span>
        </div>

        <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-wide drop-shadow-md">
          Rooms & Tariff
        </h1>

        <p className="font-serif italic text-gold-300 text-sm md:text-base max-w-2xl mx-auto font-bold drop-shadow">
          Comfortable Stay • Clean & Hygienic Rooms • Quality Service
        </p>

        {/* 24h Policy Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-gold-400/40 text-gold-200 text-xs font-bold font-mono shadow-md">
          <Clock className="w-4 h-4 text-gold-400" />
          <span>24 Hours Check-in to Check-out</span>
        </div>
      </div>
    </section>
  );
}
