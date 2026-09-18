import React, { useState } from 'react';
import { IndianRupee, MapPin, ShieldCheck, MessageCircle } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const items = [
    {
      icon: IndianRupee,
      primary: '₹500 / Night',
      secondary: 'Transparent budget pricing',
      badge: 'Zero Hidden Fees',
      detail: 'Pay exactly ₹500 upon check-in. No unexpected surge taxes or linen charges.',
    },
    {
      icon: MapPin,
      primary: 'Police Bazar',
      secondary: 'Central Thana Road address',
      badge: 'Transit Epicenter',
      detail: '2-min walk to Guwahati sumo stand & 3-min to Cherrapunji morning sumos.',
    },
    {
      icon: ShieldCheck,
      primary: '24/7 Security',
      secondary: 'Round-the-clock safety',
      badge: 'Beside Sadar PS',
      detail: 'Adjacent to main Shillong Sadar Police Station with continuous on-site staff.',
    },
    {
      icon: MessageCircle,
      primary: 'WhatsApp Booking',
      secondary: 'Direct host communication',
      badge: '<15m Reply Time',
      detail: 'No commission middlemen. Direct instant confirmation with the local host.',
    },
  ];

  return (
    <section
      id="value-strip"
      className="bg-[#ECE7DA] border-y border-[#123B2A]/10 py-5 sm:py-6 relative z-20"
      aria-label="Key Features Summary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredIdx === index;

            return (
              <div
                key={item.primary}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`p-3.5 sm:p-4 rounded-xl transition-all duration-200 border cursor-default flex flex-col justify-between ${
                  isHovered
                    ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-lg -translate-y-1'
                    : 'bg-[#F7F4EC] text-[#1C2923] border-[#123B2A]/15'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                    isHovered
                      ? 'bg-[#0A241A] text-[#C89A3D] border-[#C89A3D]/40'
                      : 'bg-[#123B2A]/8 text-[#123B2A] border-[#123B2A]/15'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded ${
                    isHovered ? 'bg-[#C89A3D] text-[#071912]' : 'bg-[#123B2A]/10 text-[#123B2A]'
                  }`}>
                    {item.badge}
                  </span>
                </div>

                <div>
                  <div className={`text-sm font-serif font-bold tracking-wide ${isHovered ? 'text-[#F7F4EC]' : 'text-[#123B2A]'}`}>
                    {item.primary}
                  </div>
                  <div className={`text-[11px] mt-0.5 font-normal leading-tight ${isHovered ? 'text-[#F7F4EC]/80' : 'text-[#4F5E56]'}`}>
                    {isHovered ? item.detail : item.secondary}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
