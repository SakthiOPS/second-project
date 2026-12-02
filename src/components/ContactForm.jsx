import React, { useState } from 'react';
import { Send, CheckCircle2, Clock } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: 'Room Booking Enquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `🏨 *NEW ROOM ENQUIRY - PRS 5 RESIDENCY (TIRUVARUR)*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
📧 *Email:* ${formData.email || 'N/A'}
🎯 *Purpose:* ${formData.purpose}
💬 *Message:* ${formData.message}
━━━━━━━━━━━━━━━━━━━━
Address: No. 5, Kamalalayam West Bank, Tiruvarur`;

    window.open(`https://wa.me/${RESIDENCY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="lg:col-span-6 bg-white border border-gold-500/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
      <div>
        <span className="text-xs font-bold text-gold-700 uppercase tracking-wider block mb-1">
          Direct Message
        </span>
        <h3 className="font-cinzel text-xl md:text-2xl font-bold text-navy-900">
          Send an Enquiry
        </h3>
        <p className="text-xs text-slate-600 mt-1">
          Have questions about rooms, tariffs, or group stays? Submit your enquiry below.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-3 my-auto">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h4 className="text-lg font-bold text-emerald-950">Enquiry Prepared!</h4>
          <p className="text-xs text-slate-600">
            Your message has been formatted for WhatsApp. Our front desk team will respond shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-bold text-gold-700 underline pt-2"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 mb-1 font-bold">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-bold">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 mb-1 font-semibold">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="e.g. name@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-700 mb-1 font-bold">Purpose of Enquiry</label>
                <select
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:border-gold-500 focus:outline-none font-medium"
                >
                  <option value="Single Non-AC Room Booking (₹1,500)">Single Non-AC Room Booking (₹1,500)</option>
                  <option value="AC Room Booking (₹1,800)">AC Room Booking (₹1,800)</option>
                  <option value="Deluxe Room Booking (₹5,000)">Deluxe Room Booking (₹5,000)</option>
                  <option value="General Stay Enquiry">General Stay Enquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 mb-1 font-bold">Your Message / Check-in Dates</label>
              <textarea
                rows="4"
                required
                placeholder="Provide details such as check-in date, number of rooms, cot preference, or questions..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-800 focus:border-gold-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            {/* Brand Highlight Card (Logo + Tagline + Motto) - Larger & Bolder */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-gold-50 border border-gold-500/40 flex items-center gap-4 sm:gap-5 shadow-md">
              {/* Left: PRS 5 Circular Logo (Larger) */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-br from-amber-400 via-gold-300 to-amber-600 shadow-lg shrink-0 flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt="PRS 5 Residency"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Right: Tagline & Motto (Stay • Dine • Enjoy Centered) */}
              <div className="flex-1 space-y-1.5">
                <h4 className="font-serif italic text-navy-950 text-sm sm:text-base md:text-lg font-bold leading-tight text-center sm:text-left">
                  “Your Comfortable Stay in Tiruvarur”
                </h4>
                <div className="flex items-center justify-center gap-3 text-xs sm:text-sm md:text-base font-black text-amber-700 tracking-widest font-sans py-1 bg-amber-100/60 rounded-xl border border-amber-200/80 shadow-xs">
                  <span>Stay</span>
                  <span className="text-gold-600">•</span>
                  <span>Dine</span>
                  <span className="text-gold-600">•</span>
                  <span>Enjoy</span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-600 font-semibold flex items-center justify-center sm:justify-start gap-1.5 pt-0.5">
                  <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                  <span>24 Hours Check-in to Check-out • Kamalalayam West Bank</span>
                </p>
              </div>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 mt-4"
          >
            <Send className="w-4 h-4" />
            <span>Send Enquiry via WhatsApp</span>
          </button>
        </form>
      )}
    </div>
  );
}
