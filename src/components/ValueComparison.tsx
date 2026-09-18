import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';


export const ValueComparison: React.FC = () => {
  const rows = [
    {
      feature: 'Price per Night',
      shasti: '₹500 / night',
      hotel: '₹2,000 – ₹3,500',
      outskirts: '₹850 + ₹300 cab',
      highlight: true,
    },
    {
      feature: 'Prime Location',
      shasti: 'Thana Road, Central Police Bazar',
      hotel: 'Police Bazar commercial streets',
      outskirts: '3–5 km away (requires taxis)',
      highlight: false,
    },
    {
      feature: '24/7 Security Landmark',
      shasti: 'Beside Sadar Police Station + on-site staff',
      hotel: 'Standard hotel reception',
      outskirts: 'Isolated road / unattended gates',
      highlight: false,
    },
    {
      feature: 'Bed Privacy System',
      shasti: 'Full blackout privacy curtains on every bunk',
      hotel: 'Private room (high cost)',
      outskirts: 'Open bunks without personal curtains',
      highlight: false,
    },
    {
      feature: 'Hot Showers',
      shasti: 'Reliable steaming hot water included',
      hotel: 'Usually included',
      outskirts: 'Often solar-only (cold on rainy days)',
      highlight: false,
    },
    {
      feature: 'Cherrapunji & Dawki Transit',
      shasti: 'Walk 3 mins to central sumo / cab stands',
      hotel: 'Walking distance in center',
      outskirts: 'Must hire expensive taxi into center first',
      highlight: false,
    },
    {
      feature: 'High-Speed Wi-Fi',
      shasti: 'Included throughout dormitory',
      hotel: 'Often weak in upper rooms',
      outskirts: 'Included',
      highlight: false,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F4EC] relative overflow-hidden" aria-label="Shillong Stay Value Comparison">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Honest Perspective
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Why Explorers Choose <br />
            <span className="italic font-light">The Shasti&apos;s Dormitory</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-4 font-normal leading-relaxed max-w-xl mx-auto">
            Transparent comparison for solo backpackers, groups, and remote professionals planning their stay in Shillong.
          </p>
        </div>

        {/* Mobile Horizontal Scroll Cue */}
        <div className="sm:hidden text-[11px] text-[#4F5E56] text-center mb-3 font-mono flex items-center justify-center gap-1.5 bg-[#123B2A]/5 py-1.5 px-3 rounded-full mx-auto w-fit border border-[#123B2A]/10">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D] animate-ping" />
          <span>Swipe table horizontally &rarr;</span>
        </div>

        {/* Comparison Table Container */}
        <div className="overflow-x-auto pb-4 rounded-xl -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b-2 border-[#123B2A]/20">
                <th className="py-4 px-4 sm:px-6 text-xs uppercase tracking-widest font-bold text-[#4F5E56] w-1/3">
                  Feature / Benefit
                </th>
                <th className="py-4 px-4 sm:px-6 text-center bg-[#123B2A] text-[#F7F4EC] rounded-t-xl w-1/3 shadow-md relative">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C89A3D] text-[#071912] text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-0.5 rounded-full shadow-sm">
                    Best Value
                  </span>
                  <div className="font-serif text-lg sm:text-xl font-bold mt-1">
                    The Shasti&apos;s
                  </div>
                  <div className="text-xs font-sans text-[#C89A3D] font-semibold mt-0.5">
                    ₹500 / night
                  </div>
                </th>
                <th className="py-4 px-4 sm:px-6 text-center text-xs uppercase tracking-wider font-semibold text-[#4F5E56] w-1/6">
                  Typical Central Hotel
                </th>
                <th className="py-4 px-4 sm:px-6 text-center text-xs uppercase tracking-wider font-semibold text-[#4F5E56] w-1/6">
                  Outskirts Hostel
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B2A]/10 text-xs sm:text-sm">
              {rows.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={idx % 2 === 0 ? 'bg-[#ECE7DA]/30' : 'bg-transparent'}
                >
                  <td className="py-4 px-4 sm:px-6 font-medium text-[#1C2923]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-center bg-[#123B2A]/5 border-x border-[#123B2A]/15 font-semibold text-[#0A241A]">
                    <div className="inline-flex items-center gap-1.5 justify-center">
                      <Check className="w-4 h-4 text-[#0F6030] shrink-0" />
                      <span>{row.shasti}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-center text-[#4F5E56]">
                    {row.hotel}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-center text-[#4F5E56]">
                    {row.outskirts}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Booking Guarantee */}
        <div className="mt-10 text-center">
          <a
            href="#booking"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A] transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <span>Book A ₹500 Curtained Bunk on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
          </a>
        </div>

      </div>
    </section>
  );
};
