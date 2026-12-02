import React, { useState } from 'react';
import { Check, ArrowUpRight, Plus, Minus, MapPin, Clock, ShieldCheck, Sparkles, Phone, BedDouble, Wifi, Car, Zap, Droplets, Navigation, CheckCircle2, Calendar } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';

import img1 from '../assets/all-images/about-images/1.png'

export default function AboutSection({ onOpenBooking, setActivePage }) {
  const [accordionOpen, setAccordionOpen] = useState('highlights'); // 'highlights' or 'tariff'

  return (
    <section className="py-12 md:py-14 bg-[#EEF2F6] text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column (7 Cols): Big Headline + Seamless About Details */}
          <div className="lg:col-span-7 space-y-6">

            {/* Big Modern Headline */}
            <h2 className="text-3xl sm:text-5xl md:text-5xl font-black uppercase tracking-tight text-slate-900 font-sans leading-[1.08]">
              YOUR COMFORTABLE STAY FOR MODERN LIVING
            </h2>

            {/* Seamless PRS 5 Residency About Details */}
            <div className="space-y-5 pt-1">
              {/* Badge & Subtitle */}
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-white border border-gold-500/40 p-0.5 shadow-sm flex items-center justify-center shrink-0">
                  <img src="/logo.jpg" alt="PRS 5 Logo" className="w-full h-full rounded-2xl object-cover" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold text-amber-700 uppercase tracking-widest block">
                    ABOUT PRS 5 RESIDENCY
                  </span>
                  <h3 className="font-cinzel text-xl sm:text-2xl font-extrabold text-navy-900 leading-tight">
                    “Your Comfortable Stay in Tiruvarur”
                  </h3>
                </div>
              </div>

              {/* Story Narrative */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                Welcome to <strong>PRS 5 Residency</strong>, situated at <strong>No. 5, Kamalalayam West Bank, Tiruvarur</strong>, directly overlooking the historic 33-acre Kamalalayam Temple Tank. We offer unmatched comfort with well-appointed AC and Non-AC rooms, Single & Double Cot arrangements, and spacious Deluxe accommodations with 24 Hours flexible check-in. Whether you are visiting for pilgrimage, family events, or business, we provide a peaceful, hygienic, and convenient atmosphere.
              </p>

              {/* Quick Stat Highlights */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 py-1">
                <div className="bg-white/90 border border-slate-200/90 rounded-xl p-2.5 text-center shadow-xs">
                  <span className="block font-black text-amber-700 text-lg sm:text-xl font-mono">33-Acre</span>
                  <span className="text-[10px] sm:text-xs text-slate-600 font-medium">Tank View</span>
                </div>
                <div className="bg-white/90 border border-slate-200/90 rounded-xl p-2.5 text-center shadow-xs">
                  <span className="block font-black text-amber-700 text-lg sm:text-xl font-mono">24 Hours</span>
                  <span className="text-[10px] sm:text-xs text-slate-600 font-medium">Flexible Stay</span>
                </div>
                <div className="bg-white/90 border border-slate-200/90 rounded-xl p-2.5 text-center shadow-xs">
                  <span className="block font-black text-emerald-700 text-lg sm:text-xl font-mono">100%</span>
                  <span className="text-[10px] sm:text-xs text-slate-600 font-medium">Clean & Safe</span>
                </div>
              </div>
              {/* 6 Feature Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">24 Hours Check-in</span>
                    <span className="text-[10px] text-slate-500 font-medium">Flexible 24h Cycle</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <BedDouble className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">AC & Non-AC Rooms</span>
                    <span className="text-[10px] text-slate-500 font-medium">Single & Double Cot</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">Clean & Sanitized</span>
                    <span className="text-[10px] text-slate-500 font-medium">Daily Housekeeping</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">Kamalalayam West Bank</span>
                    <span className="text-[10px] text-slate-500 font-medium">Prime Temple Location</span>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <Droplets className="w-4 h-4 text-sky-700" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">24/7 Hot Water & Power</span>
                    <span className="text-[10px] text-slate-500 font-medium">Geyser & Generator Backup</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 shadow-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold-100 flex items-center justify-center text-amber-800 shrink-0">
                    <Car className="w-4 h-4 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-navy-900 block">Vehicle Parking</span>
                    <span className="text-[10px] text-slate-500 font-medium">Safe & Monitored</span>
                  </div>
                </div>
              </div>

              {/* Key Location Proximity Highlights */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-amber-700" />
                  Key Location Advantages:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Opposite Kamalalayam</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>2 mins to Thyagaraja Temple</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>5 mins to Bus & Railway</span>
                  </div>
                </div>
              </div>
              {/* Bottom Actions */}
              <div className="pt-1 flex flex-wrap gap-3 items-center">
                <button
                  onClick={() => setActivePage('rooms')}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider shadow-sm transition flex items-center gap-2"
                >
                  <span>View Rooms & Tariff</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {onOpenBooking && (
                  <button
                    onClick={() => onOpenBooking()}
                    className="px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition flex items-center gap-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    <span>Book Room</span>
                  </button>
                )}

                <button
                  onClick={() => setActivePage('contact')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-gold-50 text-navy-900 font-bold text-xs uppercase tracking-wider transition border border-slate-300 shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-600" />
                  <span>Contact Front Desk</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Column (5 Cols): Accordion Widget + Description + Tall Architectural Image */}
          <div className="lg:col-span-5 space-y-6">

            {/* Accordion Container */}
            <div className="space-y-4">
              <div className="border-b border-slate-300 pb-4 space-y-3">

                {/* Accordion Item 1: What We Offer */}
                <div className="border-b border-slate-300/80 pb-3">
                  <button
                    onClick={() => setAccordionOpen(accordionOpen === 'highlights' ? '' : 'highlights')}
                    className="w-full flex items-center justify-between text-left group focus:outline-none"
                  >
                    <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 group-hover:text-amber-700 transition">
                      WHAT WE OFFER
                    </span>
                    <span className="text-slate-500 font-bold text-base">
                      {accordionOpen === 'highlights' ? <Minus className="w-4 h-4 text-slate-700" /> : <Plus className="w-4 h-4 text-slate-700" />}
                    </span>
                  </button>

                  {accordionOpen === 'highlights' && (
                    <div className="mt-3 flex items-center gap-4 animate-in fade-in duration-200">
                      <div className="w-20 h-14 rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-300">
                        <img
                          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80"
                          alt="PRS 5 Room"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-600 leading-snug font-medium">
                          AC & Non-AC Rooms, Single & Double Cot with 24 Hours Check-in to Check-out.
                        </p>
                      </div>
                      <button
                        onClick={() => setActivePage('rooms')}
                        className="w-8 h-8 rounded-full bg-slate-300/60 hover:bg-slate-400/70 text-slate-800 flex items-center justify-center transition shrink-0"
                        title="View Rooms"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Accordion Item 2: Pricing Plans */}
                <div>
                  <button
                    onClick={() => setAccordionOpen(accordionOpen === 'tariff' ? '' : 'tariff')}
                    className="w-full flex items-center justify-between text-left group focus:outline-none"
                  >
                    <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800 group-hover:text-amber-700 transition">
                      PRICING & ROOM TARIFF
                    </span>
                    <span className="text-slate-500 font-bold text-base">
                      {accordionOpen === 'tariff' ? <Minus className="w-4 h-4 text-slate-700" /> : <Plus className="w-4 h-4 text-slate-700" />}
                    </span>
                  </button>

                  {accordionOpen === 'tariff' && (
                    <div className="mt-3 space-y-1.5 text-xs text-slate-700 animate-in fade-in duration-200">
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span>Single Non-AC Room:</span>
                        <span className="font-bold font-mono text-slate-900">₹1,500 / day</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span>AC Room (Single/Double Cot):</span>
                        <span className="font-bold font-mono text-slate-900">₹1,800 / day</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>Deluxe Room:</span>
                        <span className="font-bold font-mono text-slate-900">₹5,000 / day</span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Description Paragraph Below Accordion */}
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                Located at No. 5, Kamalalayam West Bank, PRS 5 Residency combines clean, hygienic rooms with warm hospitality, 24 Hours flexible check-in, and all essential facilities in Tiruvarur.
              </p>
            </div>

            {/* Right Architectural Image */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-300 bg-white relative group">
              <img
                src={img1}
                alt="PRS 5 Residency Exterior & Living"
                className="w-full h-auto object-contain block group-hover:scale-[1.02] transition duration-700"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
