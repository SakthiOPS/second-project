import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

export default function ContactPhoneDirectory() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <h2 className="font-cinzel text-xl md:text-3xl font-bold text-navy-900">
          Direct Booking & Enquiry Lines (24/7)
        </h2>
        <p className="text-xs text-slate-600">
          Tap any number below to connect directly with PRS 5 Residency reception.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {RESIDENCY_INFO.phoneNumbers.map((phone, idx) => (
          <a
            key={idx}
            href={`tel:${phone.number}`}
            className="bg-white p-5 rounded-3xl border border-gold-500/30 hover:border-gold-500 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg flex items-center justify-between group"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {phone.label}
              </span>
              <span className="font-mono text-lg font-extrabold text-navy-900 group-hover:text-gold-700 transition">
                {phone.number}
              </span>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-gold-50 border border-gold-500/30 flex items-center justify-center text-gold-700 group-hover:bg-gold-100 group-hover:scale-110 transition shadow-sm">
              <Phone className="w-4 h-4" />
            </div>
          </a>
        ))}

        {/* WhatsApp Direct Card */}
        <a
          href={RESIDENCY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 rounded-3xl bg-emerald-50 border border-emerald-400 hover:border-emerald-500 transition-all duration-300 hover:-translate-y-1 flex items-center justify-between group shadow-sm hover:shadow-lg"
        >
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
              Official WhatsApp Desk
            </span>
            <span className="text-base font-extrabold text-emerald-900 group-hover:text-emerald-700 transition">
              Instant Chat & Booking
            </span>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 border border-emerald-400 flex items-center justify-center text-emerald-700 group-hover:scale-110 transition">
            <MessageSquare className="w-4 h-4" />
          </div>
        </a>
      </div>
    </div>
  );
}
