import React, { useState } from 'react';
import { MessageSquare, ArrowUpRight, X } from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';

export const WhatsAppButton: React.FC = () => {
  const [showPill, setShowPill] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-none">
      
      {/* Live Host Status Floating Pill (dismissible) */}
      {showPill && (
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A241A] text-[#F7F4EC] border border-[#C89A3D]/40 shadow-xl text-[11px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
          </span>
          <span className="font-medium text-[#F7F4EC]/90">
            Active Host &bull; <span className="text-[#C89A3D] font-mono">Reply &lt;15m</span>
          </span>
          <button
            type="button"
            onClick={() => setShowPill(false)}
            className="text-[#F7F4EC]/50 hover:text-[#F7F4EC] ml-0.5"
            aria-label="Dismiss status notification"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={generateQuickWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center bg-[#123B2A] text-[#F7F4EC] rounded-full p-3.5 sm:p-4 shadow-xl hover:shadow-2xl border border-[#C89A3D]/40 transition-all duration-300 ease-out hover:bg-[#0A241A] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#C89A3D]"
        aria-label="Chat with The Shasti's Dormitory on WhatsApp"
      >
        {/* Subtle Pulse Effect */}
        <span className="absolute -inset-0.5 rounded-full bg-[#25D366] opacity-30 group-hover:opacity-60 animate-ping pointer-events-none -z-10" />

        {/* WhatsApp Icon */}
        <div className="relative z-10 flex items-center justify-center text-[#25D366]">
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        {/* Desktop Expand on Hover Text */}
        <div className="hidden sm:flex overflow-hidden transition-all duration-300 ease-out max-w-0 group-hover:max-w-xs whitespace-nowrap pl-0 group-hover:pl-2.5 items-center gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-[#F7F4EC]">
            Chat with Host
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C89A3D]" />
        </div>
      </a>
    </div>
  );
};
