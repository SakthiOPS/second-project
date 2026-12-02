import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Clock, MapPin, MessageSquare, ChevronDown, BedDouble } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

// TESTING: Ella call links-um indha number-ku pogum.
// Website live pogum munnadi idha '' (empty) aakkidunga.
const TEST_CALL_NUMBER = '+919865167038';

const getTelHref = (number) =>
  TEST_CALL_NUMBER ? `tel:${TEST_CALL_NUMBER}` : `tel:${number}`;

const isMobileDevice = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

// Laptop-la: WhatsApp chat open aagum. Phone-la: dialer open aagum.
const handleCallClick = (e, number) => {
  if (!isMobileDevice()) {
    e.preventDefault();
    const target = TEST_CALL_NUMBER
      ? TEST_CALL_NUMBER.replace(/\D/g, '')
      : `91${number}`;
    window.open(`https://wa.me/${target}`, '_blank');
  }
};

export default function Navbar({ activePage, setActivePage, onOpenBooking }) {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', tamil: 'முகப்பு' },
    { id: 'rooms', label: 'Rooms', tamil: 'அறைகள் & கட்டணம்' },
    { id: 'contact', label: 'Contact Us', tamil: 'தொடர்புக்கு' },
  ];

  return (
    <>
      {/* Top Main Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg py-2 border-b border-gold-500/30'
            : 'bg-white py-3 border-b border-slate-200 shadow-sm'
          }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between relative">

          {/* Left Side: Desktop [NAVIGATION] button & Mobile Distinct Residency Menu Toggler + WhatsApp Icon */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Desktop: Wide [NAVIGATION] button (Unchanged on desktop) */}
            <button
              onClick={() => setNavDrawerOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-gradient-to-r from-amber-600 via-gold-600 to-amber-700 hover:from-amber-500 hover:to-gold-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-md transition-all duration-200 transform hover:scale-105"
            >
              <Menu className="w-4 h-4 sm:w-5 h-5 text-white" />
              <span>NAVIGATION</span>
            </button>

            {/* Mobile: Ultra-Modern Trending Borderless Animated Menu Toggler */}
            <button
              onClick={() => setNavDrawerOpen(true)}
              className="sm:hidden relative group flex flex-col items-center justify-center w-10 h-10 rounded-full hover:bg-slate-100/80 active:scale-85 transition-all duration-300 focus:outline-none"
              aria-label="Open Residency Menu"
            >
              {/* Minimalist 3-Line Magnetic Morphing Architecture Bars */}
              <div className="flex flex-col items-start justify-center gap-1.5 w-6">
                {/* Top line */}
                <span className="h-[2.5px] w-6 bg-slate-800 rounded-full group-hover:w-4 group-hover:bg-amber-600 group-active:translate-x-1 transition-all duration-300 shadow-sm"></span>

                {/* Middle line with accent gold shimmer */}
                <div className="flex items-center gap-1 w-full">
                  <span className="h-[2.5px] w-3.5 bg-gradient-to-r from-amber-600 to-gold-500 rounded-full group-hover:w-6 transition-all duration-300 shadow-sm"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping group-hover:opacity-0 transition-opacity"></span>
                </div>

                {/* Bottom line */}
                <span className="h-[2.5px] w-5 bg-slate-800 rounded-full group-hover:w-6 group-hover:bg-amber-600 transition-all duration-300 shadow-sm"></span>
              </div>
            </button>

            {/* Mobile: Trending Borderless Pulsing WhatsApp Button */}
            <a
              href={RESIDENCY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden relative group flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white shadow-md hover:shadow-emerald-500/30 active:scale-85 transition-all duration-300"
              title="Chat on WhatsApp"
            >
              {/* Ambient Glow Pulse */}
              <span className="absolute -inset-0.5 rounded-full bg-emerald-400/40 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition duration-300"></span>
              <MessageSquare className="w-4 h-4 fill-current relative z-10 group-hover:scale-110 transition-transform" />
            </a>

            {/* Desktop: Quick Nav Links (Unchanged on desktop) */}
            <div className="hidden md:flex items-center gap-1 ml-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActivePage(link.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition uppercase tracking-wider ${activePage === link.id
                      ? 'text-amber-700 bg-amber-50'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100'
                    }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center: Brand Circular Logo with Pure White Arch & Padding (Unchanged) */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 sm:-bottom-12 z-40">
            <button
              onClick={() => setActivePage('home')}
              className="group focus:outline-none flex flex-col items-center"
            >
              <div className="bg-white rounded-b-full px-2.5 pt-1.5 pb-3 sm:px-4 sm:pt-3 sm:pb-5 shadow-xl border-b-2 border-x-2 border-gold-500/80 flex flex-col items-center justify-center group-hover:scale-105 transition-all duration-300">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-white border-2 border-gold-500/80 shadow-md flex items-center justify-center overflow-hidden">
                  <img
                    src="/logo.jpg"
                    alt="PRS 5 Residency Tiruvarur"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Right Side: Desktop Badges + Book Room Button on the Right End */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop only: 24 Hours Check-in badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-50 border border-gold-500/40 text-[11px] font-bold text-amber-900">
              <Clock className="w-3.5 h-3.5 text-gold-600 animate-spin-slow" />
              <span>24h Check-in</span>
            </div>

            {/* Desktop / Tablet: Quick Call Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setPhoneDropdownOpen(!phoneDropdownOpen)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-md transition transform hover:scale-105"
                title="Call Booking Lines"
              >
                <Phone className="w-4 h-4 fill-current" />
              </button>

              {phoneDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white border border-gold-500/40 rounded-2xl shadow-2xl p-3 z-50 space-y-1.5 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setPhoneDropdownOpen(false)}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[11px] font-bold text-navy-900 uppercase">Booking & Enquiry</span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">24/7</span>
                  </div>
                  {RESIDENCY_INFO.phoneNumbers.map((p, idx) => (
                    <a
                      key={idx}
                      href={getTelHref(p.number)}
                      onClick={(e) => handleCallClick(e, p.number)}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-gold-50 text-xs font-semibold text-slate-700 hover:text-navy-900 transition"
                    >
                      <span className="text-[11px] text-slate-500">{p.label}</span>
                      <span className="font-mono font-bold text-amber-700">{p.number}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop only: WhatsApp Quick Circle (Since mobile has it on left) */}
            <a
              href={RESIDENCY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white items-center justify-center shadow-md transition transform hover:scale-105"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </a>

            {/* Book Room Button on Right End (Cleanly sized for Mobile & Desktop) */}
            <button
              onClick={onOpenBooking}
              className="px-3 sm:px-5 py-2 sm:py-2.5 border-2 border-amber-600 hover:bg-amber-600 text-amber-700 hover:text-white font-extrabold text-[11px] sm:text-sm uppercase tracking-wider rounded-lg transition-all duration-200 shadow-sm whitespace-nowrap"
            >
              BOOK ROOM
            </button>
          </div>
        </div>
      </header>

      {/* Full Sliding Navigation Drawer */}
      {navDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm transition-opacity"
            onClick={() => setNavDrawerOpen(false)}
          ></div>

          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-6 sm:p-8 flex flex-col justify-between z-10 animate-in slide-in-from-left duration-300 overflow-y-auto">
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border border-gold-500 p-0.5 shadow-md">
                    <img src="/logo.jpg" alt="PRS 5 Logo" className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-navy-900">PRS 5 RESIDENCY</h3>
                    <p className="text-[11px] text-amber-700 font-bold uppercase">Tiruvarur • Kamalalayam West Bank</p>
                  </div>
                </div>
                <button
                  onClick={() => setNavDrawerOpen(false)}
                  className="p-2 rounded-full text-slate-400 hover:text-navy-900 hover:bg-slate-100 transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* 3 Navigation Links */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Main Menu (3 Pages)</p>
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setActivePage(link.id);
                      setNavDrawerOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl text-base font-bold flex items-center justify-between transition ${activePage === link.id
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'text-slate-800 hover:bg-slate-100 hover:text-amber-700'
                      }`}
                  >
                    <span>{link.label}</span>
                    <span className={`text-xs font-serif ${activePage === link.id ? 'text-white' : 'text-slate-400'}`}>
                      {link.tamil}
                    </span>
                  </button>
                ))}
              </div>

              {/* Room Tariff Info */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs">
                <span className="font-bold text-amber-900 uppercase tracking-wider block">Room Tariff</span>
                <div className="flex justify-between text-slate-700">
                  <span>Single Non-AC Room:</span>
                  <span className="font-mono font-bold text-navy-900">₹1,500 / day</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>AC Room:</span>
                  <span className="font-mono font-bold text-navy-900">₹1,800 / day</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Deluxe Room:</span>
                  <span className="font-mono font-bold text-navy-900">₹5,000 / day</span>
                </div>
                <div className="pt-2 border-t border-amber-200 text-[11px] text-amber-800 font-bold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>24 Hours Check-in to Check-out</span>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Booking & Enquiry (24/7)</p>
                <div className="grid grid-cols-1 gap-1.5">
                  {RESIDENCY_INFO.phoneNumbers.map((phone, idx) => (
                    <a
                      key={idx}
                      href={getTelHref(phone.number)}
                      onClick={(e) => handleCallClick(e, phone.number)}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-500 hover:bg-amber-50 text-xs text-slate-800 flex items-center justify-between transition"
                    >
                      <span className="text-slate-500 text-[11px] font-medium">{phone.label}</span>
                      <span className="font-mono font-bold text-amber-700 flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {phone.number}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="pt-6 border-t border-slate-200">
              <button
                onClick={() => {
                  setNavDrawerOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md"
              >
                Instant Room Reservation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}