import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, MessageSquare, ArrowUpRight, ArrowUp, ShieldCheck, Sparkles, Navigation, Heart, ExternalLink } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';
// import img1 from '../assets/all-images/about-images/1.png';
// import img2 from '../assets/all-images/about-images/2.png';

export default function Footer({ setActivePage, onOpenBooking }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const roomImages = [
    // img1,
    // img2,
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % roomImages.length);
    }, 3000);
    return () => clearInterval(slideTimer);
  }, [roomImages.length]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer className="relative bg-[#070E1E] text-slate-200 pt-14 pb-10 overflow-hidden font-sans rounded-t-[3rem] lg:rounded-t-[4.5rem] shadow-2xl mt-6">

      {/* Ambient Radial Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      {/* Huge Subtle Watermark in Background */}
      <div className="absolute -top-10 right-0 font-cinzel text-[7rem] md:text-[12rem] font-black text-white/[0.02] tracking-widest pointer-events-none select-none -z-10 leading-none">
        PRS 5
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* Top Hero Ribbon: Grand Title & 1-Click WhatsApp Instant Reservation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Tiruvarur Kamalalayam West Bank</span>
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              YOUR COMFORTABLE STAY AWAITS AT PRS 5
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              24 Hours flexible check-in to check-out • Pristine hygienic rooms • Pure veg dining support beside sacred Kamalalayam Lake.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-navy-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-500/25 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              <span>Instant Room Booking</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={RESIDENCY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 hover:text-white border border-emerald-500/30 font-bold text-xs uppercase tracking-wider backdrop-blur-md transition flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Center Grid: 3 Responsive Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Column 1: Royal Brand Emblem & Landmark + Social Media Icons (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full p-1 bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-600 shadow-xl shrink-0">
                <img
                  src="/logo.jpg"
                  alt="PRS 5 Emblem"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-cinzel text-xl font-extrabold text-white tracking-wide">
                  PRS 5 RESIDENCY
                </h3>
                <p className="text-xs text-amber-400 font-serif font-bold">
                  பி.ஆர்.எஸ் 5 ரெசிடென்சி • TIRUVARUR
                </p>
                <p className="text-[11px] text-slate-400">Kamalalayam West Bank</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Located in the spiritual heart of Tiruvarur, offering comfortable single & double cot AC and Non-AC accommodations with round-the-clock 24-hour cycle check-in.
            </p>

            <div className="p-3.5 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 space-y-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-200">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium">{RESIDENCY_INFO.address}</span>
              </div>
              <p className="text-[11px] text-slate-400 pl-6">
                Opposite Kamalalayam Lake, walking distance to Sri Thyagarajaswamy Temple.
              </p>
            </div>
            {/* Social Media Connect Icons Bar */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-bold text-amber-400/90 uppercase tracking-wider block">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {/* WhatsApp */}
                <a
                  href={RESIDENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
                  title="WhatsApp"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.072-2.072-.505-1.503-.63-2.457-2.164-2.531-2.264-.075-.1-1.22-1.625-1.22-3.099 0-1.474.774-2.197 1.05-2.497.275-.3.6-.375.8-.375.2 0 .4 0 .575.013.188.012.438-.075.688.525.25.6.85 2.075.925 2.225.075.15.125.325.025.525-.1.2-.15.325-.3.5-.15.175-.313.388-.45.525-.15.15-.312.312-.138.612.175.3 1.2 2.05 2.55 3.25.55.5 1.025.75 1.325.85.3.1.575.05.775-.175.2-.225.875-1.025 1.1-1.375.225-.35.45-.3.75-.175.3.125 1.9.9 2.225 1.05.325.15.55.225.625.35.075.125.075.725-.069 1.13z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-pink-500/15 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 text-pink-400 hover:text-white border border-pink-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-blue-600/15 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
                  title="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z" />
                  </svg>
                </a>

                {/* Google Maps Pin */}
                <a
                  href="https://maps.google.com/?q=Kamalalayam+West+Bank+Tiruvarur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-navy-950 border border-amber-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
                  title="Google Maps Location"
                >
                  <MapPin className="w-4 h-4" />
                </a>

                {/* Direct Call */}
                <a
                  href="tel:9655585515"
                  className="w-9 h-9 rounded-xl bg-yellow-500/15 hover:bg-yellow-500 text-yellow-400 hover:text-navy-950 border border-yellow-500/30 flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
                  title="Call Reception"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Transparent Tariffs & Quick Access (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Room Tariff & Booking
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                24h Flexible Stay
              </span>
            </div>
            <div className="space-y-2.5">
              {ROOMS_DATA.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setActivePage('rooms')}
                  className="p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] transition-all duration-300 cursor-pointer flex items-center justify-between group border border-transparent hover:border-amber-500/30"
                >
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-amber-300 transition block">
                      {room.name}
                    </span>
                    <span className="text-[11px] text-slate-400 font-normal">
                      {room.bedType}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-base font-extrabold text-amber-400 group-hover:text-amber-300 block">
                      ₹{room.tariff}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase font-sans">/ day</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick 3 Pages Switcher */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setActivePage('home')}
                className="flex-1 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-[11px] font-bold text-slate-300 hover:text-white transition text-center"
              >
                Home
              </button>
              <button
                onClick={() => setActivePage('rooms')}
                className="flex-1 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-[11px] font-bold text-slate-300 hover:text-white transition text-center"
              >
                Rooms
              </button>
              <button
                onClick={() => setActivePage('contact')}
                className="flex-1 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-[11px] font-bold text-slate-300 hover:text-white transition text-center"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Column 3: Live Google Map + Center Pulse Animation + Auto-Swiper Room Carousel (4 Cols) */}
          <div className="lg:col-span-4 space-y-3.5">

            {/* Header with Direct Call action */}
            <div className="flex items-center justify-between pb-1 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Live Map & Room Slider
              </span>
              <a
                href="tel:9655585515"
                className="text-[10px] text-amber-300 font-bold hover:text-white flex items-center gap-1 transition"
              >
                <Phone className="w-3 h-3 text-amber-400" />
                <span>9655585515</span>
              </a>
            </div>
            {/* Google Map Box */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900 relative shadow-lg group">
              <iframe
                title="PRS 5 Residency Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.519893575732!2d79.62906389999999!3d10.7767235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a55478c5c796361%3A0x2860186e20ea0ecb!2sPRS%20RESIDENCY!5e1!3m2!1sen!2sin!4v1787927574195!5m2!1sen!2sin"
                className="w-full h-32 border-0 filter contrast-105 opacity-90 group-hover:opacity-100 transition duration-300"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
              <a
                href="https://maps.google.com/?q=Kamalalayam+West+Bank+Tiruvarur"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-navy-950/85 hover:bg-amber-500 hover:text-navy-950 text-white text-[10px] font-bold tracking-wider backdrop-blur-md border border-white/20 transition flex items-center gap-1 shadow-md"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open Map</span>
              </a>
            </div>

            {/* Center Animated Pulsing Bridge / Divider */}
            <div className="relative py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-400/20 to-amber-500/10 border border-amber-500/30 overflow-hidden shadow-inner flex items-center justify-between">
              {/* Shimmer light sweep animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-300/25 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>

              {/* Pulsing Beacon */}
              <div className="flex items-center gap-2 relative z-10">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                </span>
                <span className="text-[10px] font-extrabold text-amber-300 tracking-wider uppercase font-cinzel">
                  Kamalalayam Lake View
                </span>
              </div>

              {/* Sparkle Tag */}
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-200 relative z-10">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-amber-200 font-mono">24h Check-in</span>
              </div>
            </div>

            {/* Pure Clean Room Image Swiper Slider (Only Image Swiping, No Text, No Dots, No Icons) */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900 relative shadow-xl h-36 w-full group">
              <img
                key={currentSlide}
                src={roomImages[currentSlide]}
                alt="PRS 5 Room Preview"
                className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-105 animate-in fade-in duration-500"
              />
            </div>

          </div>

        </div>

        {/* Bottom Smooth Bar: Copyright, Powered By & Scroll to Top */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-left">
            <p>© {new Date().getFullYear()} PRS 5 RESIDENCY, TIRUVARUR. All Rights Reserved.</p>
            <span className="hidden sm:inline text-slate-600">•</span>
            <p className="text-[11px] text-slate-400">
              Powered by{' '}
              <a
                href="https://mdsdigitalhub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300 font-bold hover:underline transition"
              >
                MDS Digital Hub
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3 text-amber-400/90 font-medium">
            <span>Comfortable Stay</span>
            <span>•</span>
            <span>Clean Rooms</span>
            <span>•</span>
            <span>Quality Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
