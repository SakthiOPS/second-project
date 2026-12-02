import React, { useState } from 'react';
import { Calculator, Calendar, BedDouble, Users, Check, MessageSquare, Phone, Sparkles, Clock } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';

export default function TariffCalculator({ onSelectRoomForBooking }) {
  const [selectedRoomId, setSelectedRoomId] = useState('ac-room');
  const [cotPreference, setCotPreference] = useState('double');
  const [days, setDays] = useState(1);
  const [rooms, setRooms] = useState(1);

  const currentRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[1];
  const totalAmount = currentRoom.tariff * days * rooms;

  const handleBookViaWhatsApp = () => {
    const text = `🏨 *TARIFF ENQUIRY & ROOM BOOKING - PRS 5 RESIDENCY*
━━━━━━━━━━━━━━━━━━━━
🛏️ *Room Type:* ${currentRoom.name}
💰 *Tariff Rate:* ₹${currentRoom.tariff} / day (24 Hours Check-in to Check-out)
🛌 *Cot Preference:* ${cotPreference === 'double' ? 'Double Cot' : 'Single Cot'}
🔑 *No. of Rooms:* ${rooms}
⏱️ *Duration:* ${days} Day(s) (24h Cycles)

🧾 *Calculated Total Estimate:* ₹${totalAmount.toLocaleString('en-IN')}
📍 *Address:* No. 5, Kamalalayam West Bank, Tiruvarur
━━━━━━━━━━━━━━━━━━━━
Please confirm room availability.`;

    window.open(`https://wa.me/${RESIDENCY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-white border border-gold-500/40 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-8 items-start relative z-10">
        {/* Left Form Controls */}
        <div className="flex-1 space-y-6 w-full">
          <div>
            <div className="inline-flex items-center gap-2 text-gold-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Calculator className="w-4 h-4 text-gold-600" />
              <span>Transparent Tariff Calculator</span>
            </div>
            <h3 className="font-cinzel text-xl md:text-2xl font-bold text-navy-900">
              Calculate Your Stay Tariff
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Select room category and duration to get instant net tariff with our 24-hour check-in policy.
            </p>
          </div>

          {/* Room Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-navy-900 uppercase tracking-wide">
              1. Choose Room Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ROOMS_DATA.map((room) => {
                const isSelected = selectedRoomId === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`p-4 rounded-2xl text-left border transition-all relative ${
                      isSelected
                        ? 'bg-amber-50/90 border-gold-500 shadow-md ring-1 ring-gold-500'
                        : 'bg-slate-50/70 border-slate-200 hover:border-gold-400 text-slate-700'
                    }`}
                  >
                    {room.badge && (
                      <span className="absolute -top-2 right-2 text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 uppercase shadow-sm">
                        {room.badge}
                      </span>
                    )}
                    <p className="text-xs font-bold text-navy-900">{room.name}</p>
                    <p className="text-base font-extrabold text-gold-800 font-mono mt-1">
                      ₹{room.tariff.toLocaleString('en-IN')}
                      <span className="text-[10px] text-slate-500 font-sans font-normal"> /day</span>
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cot Type & Configuration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Cot Preference
              </label>
              <select
                value={cotPreference}
                onChange={(e) => setCotPreference(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none font-medium"
              >
                <option value="double">Double Cot Room</option>
                <option value="single">Single Cot Room</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Number of Days (24h Cycles)
              </label>
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none font-mono font-medium"
              >
                {[1, 2, 3, 4, 5, 6, 7, 10, 14, 21, 30].map((d) => (
                  <option key={d} value={d}>
                    {d} {d === 1 ? 'Day (24 Hours)' : 'Days'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Number of Rooms
              </label>
              <select
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none font-mono font-medium"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((r) => (
                  <option key={r} value={r}>
                    {r} {r === 1 ? 'Room' : 'Rooms'}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        {/* Right Summary Card */}
        <div className="w-full lg:w-80 bg-slate-50 p-6 rounded-2xl border border-gold-500/40 shadow-md space-y-5">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-[11px] font-bold text-gold-700 uppercase tracking-wider">Stay Summary</span>
            <h4 className="font-cinzel text-lg font-bold text-navy-900 mt-1">{currentRoom.name}</h4>
            <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-gold-600" />
              <span>24 Hours Check-in to Check-out</span>
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between text-slate-700">
              <span>Room Tariff:</span>
              <span className="font-mono text-navy-900 font-bold">₹{currentRoom.tariff} / day</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Duration:</span>
              <span className="font-mono text-navy-900 font-semibold">{days} Day(s)</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Rooms Count:</span>
              <span className="font-mono text-navy-900 font-semibold">{rooms} Room(s)</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Cot Preference:</span>
              <span className="text-navy-900 font-semibold capitalize">{cotPreference} Cot</span>
            </div>
          </div>

          {/* Grand Total */}
          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs text-slate-500 font-medium">Total Net Amount</div>
            <div className="text-3xl font-extrabold font-mono text-navy-950">
              ₹{totalAmount.toLocaleString('en-IN')}
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              *24 Hours cycle from check-in time.
            </p>
          </div>
          {/* Actions */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleBookViaWhatsApp}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Book via WhatsApp</span>
            </button>
            <a
              href={`tel:${RESIDENCY_INFO.phoneNumbers[0].number}`}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-gold-50 border border-gold-500/40 text-navy-900 font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              <span>Call {RESIDENCY_INFO.phoneNumbers[0].number}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
