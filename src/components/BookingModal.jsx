import React, { useState } from 'react';
import { X, Calendar, Phone, Check, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { RESIDENCY_INFO, ROOMS_DATA } from '../data/residencyData';

export default function BookingModal({ isOpen, onClose, defaultRoomId }) {
  if (!isOpen) return null;

  const [selectedRoom, setSelectedRoom] = useState(defaultRoomId || 'ac-room');
  const [cotPreference, setCotPreference] = useState('double');
  const [checkInDate, setCheckInDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [checkInTime, setCheckInTime] = useState('12:00');
  const [nights, setNights] = useState(1);
  const [roomsCount, setRoomsCount] = useState(1);
  const [guestsCount, setGuestsCount] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const currentRoom = ROOMS_DATA.find((r) => r.id === selectedRoom) || ROOMS_DATA[1];
  const grandTotal = currentRoom.tariff * nights * roomsCount;

  // Letters (English + Tamil), space, dot mattum
  const onlyLetters = (value) => value.replace(/[^\p{L}\p{M}\s.]/gu, '');

  // Name: text mattum
  const handleNameChange = (e) => {
    setName(onlyLetters(e.target.value));
  };

  // City: text mattum
  const handleCityChange = (e) => {
    setCity(onlyLetters(e.target.value));
  };

  // Phone: number mattum, max 10 digits
  const handlePhoneChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(onlyDigits);
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanCity = city.trim();

    if (!cleanName || !phone) {
      alert('Please provide your Name and Contact Phone Number');
      return;
    }

    // Name-la letters irukkanum
    if (!/[\p{L}]/u.test(cleanName)) {
      alert('Please enter a valid name (letters only)');
      return;
    }

    // Valid Indian mobile number: 10 digits, 6/7/8/9-la start aaganum
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    const message = `🏨 *ROOM BOOKING & ENQUIRY - PRS 5 RESIDENCY (TIRUVARUR)*
━━━━━━━━━━━━━━━━━━━━
👤 *Guest Name:* ${cleanName}
📞 *Contact Phone:* ${phone}
🌆 *From City:* ${cleanCity || 'Not specified'}

🛏️ *Room Type:* ${currentRoom.name} (₹${currentRoom.tariff} / day)
🛌 *Cot Preference:* ${cotPreference === 'double' ? 'Double Cot' : 'Single Cot'}
🔑 *No. of Rooms:* ${roomsCount}
👥 *Guests:* ${guestsCount} Person(s)
📅 *Check-in Date:* ${checkInDate} at ${checkInTime}
⏱️ *Duration:* ${nights} Day(s)
${specialRequests ? `📝 *Special Requests:* ${specialRequests}\n` : ''}
🧾 *Total Tariff Estimate:* ₹${grandTotal.toLocaleString('en-IN')}
📍 *Address:* No. 5, Kamalalayam West Bank, Tiruvarur
━━━━━━━━━━━━━━━━━━━━
Please confirm room availability. Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${RESIDENCY_INFO.whatsappNumber}?text=${encoded}`, '_blank');
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-navy-950/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-gold-500/40 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-navy-900 p-4 sm:p-6 border-b border-gold-500/40 flex items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white p-0.5 shadow-md flex items-center justify-center">
              <img src="/logo.jpg" alt="PRS 5" className="w-full h-full rounded-full object-cover" />
            </div>
            <div className="min-w-0">
              <h3 className="font-cinzel text-sm sm:text-lg md:text-xl font-bold text-gold-300 leading-tight">
                PRS 5 RESIDENCY RESERVATION
              </h3>
              <p className="mt-0.5 text-[10px] sm:text-xs text-slate-300 font-medium flex items-start sm:items-center gap-1.5 sm:gap-2">
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-400 shrink-0 mt-0.5 sm:mt-0" />
                <span>24 Hours Check-in to Check-out • Kamalalayam West Bank</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 shrink-0 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {/* Content Form */}
        <form onSubmit={handleSendWhatsApp} className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-h-[78vh] sm:max-h-[75vh] overflow-y-auto custom-scrollbar bg-slate-50/50">
          {/* Room Selection */}
          <div>
            <label className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-2">
              Select Room Type
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {ROOMS_DATA.map((room) => {
                const isSelected = selectedRoom === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoom(room.id)}
                    className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-amber-50/90 border-gold-500 shadow-md ring-1 ring-gold-500'
                        : 'bg-white border-slate-200 hover:border-gold-400'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-[11px] sm:text-xs font-bold text-navy-900 leading-tight line-clamp-2">
                        {room.name}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-600 shrink-0" />}
                    </div>
                    <div className="mt-1.5 sm:mt-2 text-sm sm:text-base font-extrabold text-gold-800 font-mono">
                      ₹{room.tariff.toLocaleString('en-IN')}
                      <span className="text-[9px] sm:text-[10px] font-normal text-slate-500 block font-sans">/ day</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cot Preference */}
          <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm">
            <span className="block text-xs font-bold text-navy-900 mb-2">Cot Preference</span>
            <div className="flex gap-4 sm:gap-6">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="cot"
                  checked={cotPreference === 'double'}
                  onChange={() => setCotPreference('double')}
                  className="accent-gold-600 w-4 h-4"
                />
                <span>Double Cot Room</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name="cot"
                  checked={cotPreference === 'single'}
                  onChange={() => setCotPreference('single')}
                  className="accent-gold-600 w-4 h-4"
                />
                <span>Single Cot Room</span>
              </label>
            </div>
          </div>

          {/* Dates & Duration */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Check-in Date</label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Time</label>
              <input
                type="time"
                value={checkInTime}
                onChange={(e) => setCheckInTime(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Days (24h Cycles)</label>
              <select
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none font-medium"
              >
                {[1, 2, 3, 4, 5, 7, 10, 15].map((d) => (
                  <option key={d} value={d}>
                    {d} {d === 1 ? 'Day (24 Hours)' : 'Days'}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Rooms Count</label>
              <select
                value={roomsCount}
                onChange={(e) => setRoomsCount(Number(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none font-medium"
              >
                {[1, 2, 3, 4, 5, 8, 10].map((r) => (
                  <option key={r} value={r}>
                    {r} {r === 1 ? 'Room' : 'Rooms'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Guest Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
              <input
                type="text"
                placeholder="e.g. Ramesh Kumar"
                value={name}
                onChange={handleNameChange}
                maxLength={50}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit mobile number"
                placeholder="e.g. 9876543210"
                value={phone}
                onChange={handlePhoneChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City / Hometown</label>
              <input
                type="text"
                placeholder="e.g. Chennai"
                value={city}
                onChange={handleCityChange}
                maxLength={40}
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gold-500/40 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5 sm:gap-3">
            <div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
                {currentRoom.name} x {roomsCount} room(s) x {nights} day(s)
              </div>
              <div className="text-lg sm:text-xl md:text-3xl font-extrabold font-mono text-navy-900">
                Estimated Tariff: ₹{grandTotal.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-emerald-800 bg-emerald-50 px-2.5 sm:px-3 py-1.5 rounded-xl border border-emerald-300 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Direct Residency Rate • 24h Check-in</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <button
              type="submit"
              className="flex-1 py-3 sm:py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Booking Request on WhatsApp</span>
            </button>
            <a
              href={`tel:${RESIDENCY_INFO.phoneNumbers[0].number}`}
              className="py-3 sm:py-3.5 px-5 rounded-xl bg-gold-50 hover:bg-gold-100 border border-gold-500/40 text-navy-900 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-gold-600" />
              <span>Call Front Desk Directly</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}