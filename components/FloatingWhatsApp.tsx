'use client';

import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl =
    'https://wa.me/919866742792?text=Hello%20Sitaram%20Sir%2C%20I%20visited%20KAL-KI%20Spoken%20English%20website%20and%20would%20like%20to%20book%20a%20Free%20Demo%20Class.';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KAL-KI Spoken English on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5"
    >
      <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[#121217]/95 border border-[#d4af37]/30 text-zinc-100 text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
        Book Free Demo
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_8px_25px_rgba(16,185,129,0.45)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30 animate-ping" />
        <MessageCircle className="w-7 h-7 relative z-10" />
      </span>
    </a>
  );
}