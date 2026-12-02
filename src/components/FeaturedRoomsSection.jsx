import React from 'react';
import { BedDouble, Check } from 'lucide-react';
import { ROOMS_DATA } from '../data/residencyData';

export default function FeaturedRoomsSection({ setActivePage, onSelectRoom }) {
  return (
    <section className="py-12 md:py-14 bg-white relative border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-500/30 text-gold-800 text-xs font-bold uppercase tracking-widest">
            <BedDouble className="w-3.5 h-3.5 text-gold-600" />
            <span>Room Tariff</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-5xl font-extrabold text-navy-900">
            Rooms & Daily Tariff
          </h2>
          <p className="text-xs md:text-sm text-slate-600 font-normal">
            24 Hours Check-in to Check-out • Clean & Hygienic Rooms
          </p>
          <div className="gold-divider max-w-xs mx-auto pt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between shadow-md hover:shadow-2xl ${
                room.badge === 'Popular Choice'
                  ? 'border-gold-500 ring-2 ring-gold-400'
                  : 'border-slate-200 hover:border-gold-400'
              }`}
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                  {room.badge && (
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 shadow-md uppercase tracking-wider">
                      {room.badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[11px] text-gold-300 font-serif font-bold block">{room.tamilName}</span>
                    <h3 className="font-cinzel text-lg font-bold text-white drop-shadow">{room.name}</h3>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-2xl md:text-3xl font-extrabold font-mono text-navy-950">
                        ₹{room.tariff.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500 ml-1.5 font-sans font-medium">/ day</span>
                    </div>
                    <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-300 font-bold">
                      24-Hour Cycle
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-normal">
                    {room.description}
                  </p>

                  <ul className="space-y-2 text-xs text-slate-700">
                    {room.amenities.slice(0, 4).map((amenity, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-gold-600 shrink-0 font-bold" />
                        <span className="truncate font-medium">{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 space-y-2">
                <button
                  type="button"
                  onClick={() => onSelectRoom(room.id)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider shadow-md transition"
                >
                  Book This Room
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage('rooms')}
                  className="w-full text-center text-[11px] text-slate-600 hover:text-navy-900 font-semibold transition py-1"
                >
                  View Room Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setActivePage('rooms')}
            className="px-8 py-3.5 rounded-full bg-slate-50 border border-gold-500 text-navy-900 hover:bg-gold-50 text-xs font-bold uppercase tracking-wider transition shadow-sm"
          >
            Explore Full Rooms Page & Calculator →
          </button>
        </div>
      </div>
    </section>
  );
}
