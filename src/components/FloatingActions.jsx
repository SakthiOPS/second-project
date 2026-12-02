import React, { useState } from 'react';
import { Phone, MessageSquare, X, ChevronUp, Clock, ShieldCheck } from 'lucide-react';
import { RESIDENCY_INFO } from '../data/residencyData';

export default function FloatingActions({ onOpenBooking }) {
  const [callDrawerOpen, setCallDrawerOpen] = useState(false);

  return (
    <>
      {/* Floating Action Buttons (Positioned higher up) */}
      <div className="fixed bottom-28 sm:bottom-36 right-5 sm:right-7 z-40 flex flex-col items-end gap-3">
        {/* Call Multi-Popup Dialog */}
        {callDrawerOpen && (
          <div className="w-72 bg-white border border-gold-500/50 rounded-3xl shadow-2xl p-4 backdrop-blur-xl mb-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-600" />
                <span className="text-xs font-bold text-navy-900 uppercase tracking-wider">
                  Direct Lines (24/7)
                </span>
              </div>
              <button
                onClick={() => setCallDrawerOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5 py-3">
              {RESIDENCY_INFO.phoneNumbers.map((phone, idx) => (
                <a
                  key={idx}
                  href={`tel:${phone.number}`}
                  className="flex items-center justify-between p-2 rounded-xl bg-slate-50 hover:bg-gold-50 border border-slate-200 hover:border-gold-400 text-xs transition group"
                >
                  <span className="text-slate-600 group-hover:text-navy-900 text-[11px] truncate max-w-[130px] font-medium">
                    {phone.label}
                  </span>
                  <span className="font-mono font-bold text-navy-900 group-hover:text-gold-700">
                    {phone.number}
                  </span>
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500 font-medium">
              <span className="flex items-center gap-1 text-gold-700 font-bold">
                <Clock className="w-3 h-3 text-gold-600" /> 24 Hours Desk
              </span>
              <span>Tiruvarur</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Quick Call Button */}
          <button
            onClick={() => setCallDrawerOpen(!callDrawerOpen)}
            className="flex items-center gap-2 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 px-4 py-3 rounded-full font-bold text-xs shadow-lg hover:shadow-gold-md transition-all duration-300 transform hover:scale-105"
            aria-label="Direct Phone Calls"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Call Us (5 Lines)</span>
          </button>
          {/* WhatsApp Direct Floating Button */}
          <a
            href={RESIDENCY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group p-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
            aria-label="Chat on WhatsApp"
          >
            <MessageSquare className="w-6 h-6 fill-current" />
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-navy-950 text-emerald-300 text-xs px-3 py-1.5 rounded-xl border border-emerald-500/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-xl pointer-events-none font-medium">
              Chat on WhatsApp
            </span>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full animate-ping"></span>
          </a>
        </div>
      </div>
    </>
  );
}
