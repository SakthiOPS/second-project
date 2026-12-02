import React, { useState } from 'react';
import { Users, Check, MessageSquare, Phone } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';

export default function RoomsListSection({ onSelectRoom, onOpenBooking }) {
  const [filter, setFilter] = useState('all');

  const filteredRooms = filter === 'all'
    ? ROOMS_DATA
    : filter === 'ac'
      ? ROOMS_DATA.filter(r => r.id !== 'single-non-ac')
      : ROOMS_DATA.filter(r => r.id === 'single-non-ac');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-8">
        {[
          { id: 'all', label: 'All Room Types (3)' },
          { id: 'ac', label: 'AC & Deluxe Rooms' },
          { id: 'non-ac', label: 'Non-AC Rooms' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition shadow-sm ${
              filter === tab.id
                ? 'bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-navy-950 shadow-md'
                : 'bg-white border border-slate-300 text-slate-700 hover:text-navy-900 hover:border-gold-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Detailed Room Cards in White Theme */}
      <div className="space-y-12">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 hover:border-gold-400 shadow-lg hover:shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-0 ${
              room.badge === 'Popular Choice' ? 'border-gold-500 ring-2 ring-gold-400' : 'border-slate-200'
            }`}
          >
            {/* Left Photo */}
            <div className="lg:col-span-5 relative group overflow-hidden min-h-[300px] lg:min-h-[420px]">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
              {room.badge && (
                <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 shadow-md uppercase tracking-wider">
                  {room.badge}
                </span>
              )}

              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gold-500/30 flex items-center justify-between text-xs shadow-md">
                <span className="text-slate-700 font-bold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-gold-600" />
                  {room.maxGuests}
                </span>
                <span className="text-navy-900 font-bold font-serif">
                  {room.tamilName}
                </span>
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="font-cinzel text-2xl md:text-3xl font-extrabold text-navy-900">
                      {room.name}
                    </h2>
                    <p className="text-xs text-gold-700 font-bold mt-0.5">
                      {room.bedType}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-3xl font-extrabold font-mono text-navy-950">
                      ₹{room.tariff.toLocaleString('en-IN')}
                    </div>
                    <span className="text-[11px] text-slate-500 block font-sans font-medium">
                      {room.period}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed font-normal">
                  {room.description}
                </p>

                {/* Amenities Matrix */}
                <div className="mt-6">
                  <h3 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-3">
                    Included Facilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {room.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-gold-600 shrink-0 font-bold" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Booking Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onSelectRoom(room.id)}
                  className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Reserve on WhatsApp</span>
                </button>

                <a
                  href={`tel:${RESIDENCY_INFO.phoneNumbers[0].number}`}
                  className="py-3 px-5 rounded-xl bg-slate-50 border border-slate-300 hover:bg-gold-50 text-navy-900 font-bold text-xs transition flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-600" />
                  <span>Call: {RESIDENCY_INFO.phoneNumbers[0].number}</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
