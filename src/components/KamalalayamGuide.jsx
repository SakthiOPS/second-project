import React from 'react';
import { Waves, Landmark, Music, MapPin, Sparkles, Navigation } from 'lucide-react';
import { TIRUVARUR_HIGHLIGHTS, RESIDENCY_INFO } from '../data/residencyData';

export default function KamalalayamGuide() {
  const iconMap = {
    Waves: Waves,
    Landmark: Landmark,
    Music: Music,
  };

  return (
    <section className="py-12 md:py-14 relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-500/30 text-gold-800 text-xs font-bold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            <span>Prime Divine Location</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-5xl font-extrabold text-navy-900">
            Overlooking Kamalalayam Lake
          </h2>
          <p className="font-serif italic text-gold-800 text-sm md:text-base font-bold">
            No. 5, Kamalalayam West Bank, Tiruvarur • திருவாரூர்
          </p>
          <p className="text-xs md:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Stay just steps away from the sacred 33-acre Kamalalayam Teertham and the glorious Sri Thyagarajaswamy Temple. Enjoy serene morning lake breezes and easy temple access.
          </p>
          <div className="gold-divider max-w-xs mx-auto pt-2"></div>
        </div>

        {/* 3 Landmark Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIRUVARUR_HIGHLIGHTS.map((item, index) => {
            const Icon = iconMap[item.icon] || Landmark;
            return (
              <div
                key={index}
                className="bg-slate-50/80 rounded-3xl p-7 border border-gold-500/30 hover:border-gold-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg relative group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold-100 border border-gold-500/30 flex items-center justify-center text-gold-700 mb-4 group-hover:scale-110 group-hover:bg-gold-200 transition shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-cinzel text-lg font-bold text-navy-900 mb-1">{item.title}</h3>
                <p className="text-xs text-gold-800 font-serif mb-2 font-semibold">{item.tamil}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
        {/* Location Banner with Direction */}
        <div className="mt-8 p-6 rounded-3xl bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-gold-500/40 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gold-100 border border-gold-500/40 flex items-center justify-center shrink-0">
              <Navigation className="w-5 h-5 text-gold-700" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900">How to Reach PRS 5 Residency</h4>
              <p className="text-xs text-slate-600">
                Opposite Kamalalayam Lake West Bank, 5 mins from Tiruvarur Railway Station & Bus Stand.
              </p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Kamalalayam+West+Bank+Tiruvarur"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs transition flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>Open in Google Maps</span>
          </a>
        </div>

      </div>
    </section>
  );
}
