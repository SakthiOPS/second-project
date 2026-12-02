import React, { useState, useEffect } from 'react';
import { BedDouble, Sparkles, MapPin, MessageSquare, Phone, Clock } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';

export default function Hero({ onOpenBooking, setActivePage }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = [
    {
      titleLine1: "COMFORTABLE STAY",
      titleLine2: "IN TIRUVARUR",
      subline: "Comfortable Stay • Clean Rooms • Quality Service",
      tag: "PRS 5 RESIDENCY",
      buttonText: "SEE OUR ROOMS & TARIFF",
      buttonAction: () => setActivePage('rooms'),
      bgImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=80",
    },
    {
      titleLine1: "24 HOURS CHECK-IN",
      titleLine2: "TO CHECK-OUT",
      subline: "AC & Non-AC Rooms • Single Cot & Double Cot • Deluxe Rooms",
      tag: "24 HOURS FLEXIBLE STAY",
      buttonText: "EXPLORE ROOM TARIFF",
      buttonAction: () => setActivePage('rooms'),
      bgImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=80",
    },
    {
      titleLine1: "FACING SACRED",
      titleLine2: "KAMALALAYAM LAKE",
      subline: "No. 5, Kamalalayam West Bank, Tiruvarur",
      tag: "PRIME LOCATION",
      buttonText: "CONTACT & LOCATION",
      buttonAction: () => setActivePage('contact'),
      bgImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const current = heroSlides[activeSlide];

  return (
    <section className="relative min-h-[62vh] sm:min-h-[80vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-navy-950 text-white">

      {/* Background Cinematic Slide Image */}
      <div className="absolute inset-0 z-0">
        <img
          key={activeSlide}
          src={current.bgImage}
          alt={current.titleLine1}
          className="w-full h-full object-cover object-center filter brightness-50 contrast-110 scale-105 animate-in fade-in zoom-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-navy-950/70 z-10"></div>
        <div className="absolute inset-0 bg-radial-glow z-10 pointer-events-none opacity-60"></div>
      </div>

      {/* Left Vertical Floating Action Toolbar */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-0.5 shadow-2xl">
        <button
          onClick={() => setActivePage('rooms')}
          className="w-12 h-12 bg-amber-600 hover:bg-amber-500 text-white flex items-center justify-center transition-all duration-200 group relative"
          title="Rooms & Tariff"
        >
          <BedDouble className="w-5 h-5" />
          <span className="absolute left-full ml-2 px-2.5 py-1 bg-navy-900 text-gold-300 text-xs font-bold whitespace-nowrap rounded shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
            Rooms & Tariff
          </span>
        </button>
        <button
          onClick={() => setActivePage('home')}
          className="w-12 h-12 bg-amber-700 hover:bg-amber-600 text-white flex items-center justify-center transition-all duration-200 group relative"
          title="Facilities"
        >
          <Sparkles className="w-5 h-5" />
          <span className="absolute left-full ml-2 px-2.5 py-1 bg-navy-900 text-gold-300 text-xs font-bold whitespace-nowrap rounded shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
            All Facilities
          </span>
        </button>
        <button
          onClick={() => setActivePage('contact')}
          className="w-12 h-12 bg-amber-800 hover:bg-amber-700 text-white flex items-center justify-center transition-all duration-200 group relative"
          title="Location & Contact"
        >
          <MapPin className="w-5 h-5" />
          <span className="absolute left-full ml-2 px-2.5 py-1 bg-navy-900 text-gold-300 text-xs font-bold whitespace-nowrap rounded shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
            No. 5, Kamalalayam West Bank
          </span>
        </button>
      </div>

      {/* Right Vertical Slide Indicators */}
      <div className="absolute right-2.5 sm:right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2 sm:gap-3 items-center">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`transition-all duration-300 ${
              activeSlide === idx
                ? 'w-5 sm:w-6 h-1 sm:h-1.5 bg-amber-500 rounded-full'
                : 'w-2.5 sm:w-3 h-1 sm:h-1.5 bg-white/40 hover:bg-white/70 rounded-full'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Bottom-Left Floating 24/7 Booking Pill */}
      <div className="absolute left-4 sm:left-8 bottom-6 z-30 hidden sm:flex items-center gap-2">
        <a
          href={RESIDENCY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white text-navy-950 pl-1 pr-4 py-1.5 rounded-full shadow-2xl hover:bg-gold-50 transition transform hover:scale-105 border border-gold-500/40 group"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-sm">
            <MessageSquare className="w-4 h-4 fill-current" />
          </div>
          <div className="text-left">
            <span className="text-[11px] font-bold text-navy-900 block leading-tight">24/7 Booking Desk</span>
            <span className="text-[9px] text-emerald-600 font-bold block">Online • Instant Reply</span>
          </div>
        </a>
      </div>

      {/* Main Center Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-3 sm:px-6 text-center pt-16 sm:pt-28 pb-8 sm:pb-16 w-full">
        {/* Background Watermark */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 font-extrabold text-5xl sm:text-8xl md:text-9xl tracking-widest uppercase pointer-events-none select-none font-cinzel whitespace-nowrap">
          PRS 5 RESIDENCY
        </div>

        <div className="space-y-3 sm:space-y-6 relative z-10">

          {/* Subline Pill */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-black/40 border border-gold-500/50 backdrop-blur-md">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
            <span className="text-[10px] sm:text-sm font-bold text-amber-300 tracking-wider sm:tracking-widest uppercase font-cinzel">
              {current.tag} • TIRUVARUR
            </span>
          </div>

          {/* Giant Stacked Bold Headline */}
          <div className="space-y-0.5 sm:space-y-1">
            <h1 className="text-2xl sm:text-5xl md:text-6xl lg:text-8xl font-black uppercase tracking-tight text-white drop-shadow-2xl font-sans leading-tight">
              {current.titleLine1}
            </h1>
            <h2 className="text-xl sm:text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-gold-400 to-amber-500 drop-shadow-2xl font-sans leading-tight">
              {current.titleLine2}
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-[11px] sm:text-base md:text-lg text-slate-200 font-medium max-w-2xl mx-auto drop-shadow-md px-2 leading-relaxed">
            {current.subline}
          </p>

          {/* Central Action Buttons */}
          <div className="pt-2 sm:pt-4 flex flex-row items-center justify-center gap-2 sm:gap-4 max-w-md mx-auto">
            <button
              onClick={current.buttonAction}
              className="flex-1 px-3 py-2.5 sm:px-8 sm:py-4 border-2 border-amber-500 hover:bg-amber-500 text-amber-300 hover:text-navy-950 font-extrabold text-[10px] sm:text-sm uppercase tracking-wider sm:tracking-widest transition-all duration-300 shadow-lg hover:shadow-amber-500/40 rounded-lg sm:rounded-none transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              {current.buttonText}
            </button>

            <button
              onClick={onOpenBooking}
              className="flex-1 px-3 py-2.5 sm:px-8 sm:py-4 bg-gradient-to-r from-amber-500 via-gold-500 to-amber-600 hover:from-amber-400 hover:to-gold-400 text-navy-950 font-extrabold text-[10px] sm:text-sm uppercase tracking-wider sm:tracking-widest shadow-xl transition-all duration-300 rounded-lg sm:rounded-none transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              BOOK NOW
            </button>
          </div>

          {/* Bottom 3 Room Tariff Ribbon */}
          <div className="pt-3 sm:pt-8 grid grid-cols-3 gap-1.5 sm:gap-4 max-w-2xl mx-auto">
            <div className="p-2 sm:p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg">
              <span className="text-[9px] sm:text-[10px] text-slate-300 block uppercase font-bold truncate">Single Non-AC</span>
              <span className="text-xs sm:text-base font-extrabold font-mono text-amber-400 block">₹1,500</span>
              <span className="text-[8px] sm:text-[9px] text-slate-400 block font-sans">/ day</span>
            </div>
            <div className="p-2 sm:p-3 bg-amber-500/20 backdrop-blur-md border border-amber-500/50 rounded-lg shadow-md">
              <span className="text-[9px] sm:text-[10px] text-amber-200 font-bold block uppercase truncate">AC Room</span>
              <span className="text-xs sm:text-base font-extrabold font-mono text-white block">₹1,800</span>
              <span className="text-[8px] sm:text-[9px] text-amber-300 block font-sans">/ day</span>
            </div>
            <div className="p-2 sm:p-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg">
              <span className="text-[9px] sm:text-[10px] text-slate-300 block uppercase font-bold truncate">Deluxe Room</span>
              <span className="text-xs sm:text-base font-extrabold font-mono text-amber-400 block">₹5,000</span>
              <span className="text-[8px] sm:text-[9px] text-slate-400 block font-sans">/ day</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
