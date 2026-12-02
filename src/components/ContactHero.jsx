import React from 'react';
import { Phone } from 'lucide-react';

export default function ContactHero() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden border-b border-gold-500/30">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80"
          alt="PRS 5 Residency Contact"
          className="w-full h-full object-cover object-center filter brightness-90 scale-105"
        />
        {/* Multi-layer Dark Gradient & Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-900/85 to-navy-950/95 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-radial-gold opacity-15"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          <Phone className="w-3.5 h-3.5 text-gold-400" />
          <span>24/7 Front Desk & Reservations</span>
        </div>

        <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-wide drop-shadow-md">
          Contact Us & Location
        </h1>

        <p className="font-serif italic text-gold-300 text-sm md:text-base max-w-2xl mx-auto font-bold drop-shadow">
          No. 5, Kamalalayam West Bank, Tiruvarur • 24 Hours Check-in to Check-out
        </p>

        <p className="text-xs text-slate-300 font-medium">
          “Your Comfortable Stay in Tiruvarur” • Stay • Dine • Enjoy
        </p>
      </div>
    </section>
  );
}
