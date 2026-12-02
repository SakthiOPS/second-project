import React from 'react';
import { Clock, Wind, BedDouble, Sparkles, UtensilsCrossed, Wifi, ShieldCheck, Car, Compass, CheckCircle2 } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

export default function AmenitiesSection() {
  const iconMap = {
    Clock: Clock,
    Wind: Wind,
    BedDouble: BedDouble,
    Sparkles: Sparkles,
    UtensilsCrossed: UtensilsCrossed,
    Wifi: Wifi,
    ShieldCheck: ShieldCheck,
    Car: Car,
    Compass: Compass,
  };

  return (
    <section className="py-12 md:py-14 relative bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-500/30 text-gold-800 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Hospitality & Facilities</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-5xl font-extrabold text-navy-900">
            All Essential Facilities
          </h2>
          <p className="text-sm md:text-base text-slate-600 font-normal">
            Designed for uncompromising comfort, hygienic peace of mind, and traditional warmth right beside Kamalalayam Lake.
          </p>
          <div className="gold-divider max-w-xs mx-auto pt-2"></div>
        </div>

        {/* Facilities Grid in White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESIDENCY_INFO.facilities.map((fac, idx) => {
            const IconComponent = iconMap[fac.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-gold-500/30 hover:border-gold-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-500/30 flex items-center justify-center text-gold-700 group-hover:text-gold-800 group-hover:scale-110 group-hover:bg-gold-100 transition-all duration-300 shadow-sm">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-navy-900 group-hover:text-gold-700 transition">
                      {fac.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed font-normal">
                      {fac.desc}
                    </p>
                  </div>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-gold-800 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-600" />
                  <span>Standard at PRS 5</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 24-Hour Banner Callout */}
        <div className="mt-8 bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-gold-500/40 rounded-3xl p-8 text-center shadow-xl text-white relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-300 px-4 py-1.5 rounded-full border border-gold-500/40 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>24 Hours Check-in to Check-out Guarantee</span>
            </div>
            <h3 className="font-cinzel text-2xl md:text-3xl font-bold text-white">
              Stay On Your Schedule Without Fixed Check-out Stress
            </h3>
            <p className="text-xs md:text-sm text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Arriving late night from temple darshan or early dawn by train? At PRS 5 Residency, your 24 hours start from the exact minute you check in.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
