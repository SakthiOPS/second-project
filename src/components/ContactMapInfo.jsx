import React from 'react';
import { MapPin } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

export default function ContactMapInfo() {
  return (
    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
      {/* Address Card */}
      <div className="bg-white border border-gold-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-500/40 flex items-center justify-center text-gold-700 shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-gold-700 uppercase tracking-wider block">
              Residency Address
            </span>
            <h3 className="font-cinzel text-xl font-bold text-navy-900 mt-0.5">
              PRS 5 RESIDENCY
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {RESIDENCY_INFO.address}
            </p>
            <p className="text-xs text-gold-800 font-serif mt-1 font-bold">
              கமலாலயம் மேற்குக் கரை, திருவாரூர்
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-navy-900 font-bold block">Check-in / Check-out</span>
            <span className="text-slate-600">24 Hours Flexible</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="text-amber-900 font-bold block">Tariff Starts At</span>
            <span className="text-amber-800 font-bold">₹1,500 / day</span>
          </div>
        </div>
      </div>
      {/* Google Map Embed (Full unobstructed view) */}
      <div className="rounded-3xl overflow-hidden border border-gold-500/30 shadow-xl flex-1 min-h-[380px] lg:min-h-[400px] relative bg-slate-100 flex flex-col">
        <iframe
          title="PRS RESIDENCY Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.519893575732!2d79.62906389999999!3d10.7767235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a55478c5c796361%3A0x2860186e20ea0ecb!2sPRS%20RESIDENCY!5e1!3m2!1sen!2sin!4v1787923728445!5m2!1sen!2sin"
          width="100%"
          height="100%"
          className="w-full h-full flex-1 border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    </div>
  );
}
