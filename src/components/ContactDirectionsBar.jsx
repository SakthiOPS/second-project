import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export default function ContactDirectionsBar() {
  return (
    <div className="mt-5 flex justify-center">
      <div className="max-w-2xl w-full p-4 sm:p-5 rounded-2xl bg-white border border-gold-500/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-xl bg-gold-50 border border-gold-500/40 flex items-center justify-center text-gold-700 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-cinzel font-bold text-sm text-navy-950">PRS RESIDENCY</h4>
            <p className="text-[11px] text-slate-600 font-medium">No. 5, Kamalalayam West Bank, Tiruvarur</p>
          </div>
        </div>

        <a
          href="https://maps.google.com/?q=PRS+RESIDENCY+Tiruvarur"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center gap-2 shrink-0"
        >
          <Navigation className="w-4 h-4" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
