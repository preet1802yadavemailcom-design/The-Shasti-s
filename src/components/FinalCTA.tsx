import React from 'react';
import { Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';


export const FinalCTA: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-[#071912] overflow-hidden text-center" aria-label="Book your stay at The Shasti's">
      {/* Background Image with Deep Forest Overlay */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-[#0A241A]/90 to-[#071912]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F4EC]/10 backdrop-blur-md border border-[#F7F4EC]/20 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold text-[#F7F4EC]">
            Reserve Ahead &bull; ₹500 Per Night
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12] mb-4">
          Your Shillong stay <br className="hidden sm:inline" />
          <span className="italic font-light">starts here.</span>
        </h2>

        {/* Supporting Line */}
        <p className="text-base sm:text-xl text-[#F7F4EC]/85 font-light tracking-wide mb-10 max-w-md mx-auto">
          Simple. Comfortable. Well located.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            href="#/book"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded bg-[#C89A3D] text-[#071912] hover:bg-[#E0B45C] transition-all duration-200 shadow-lg active:scale-[0.98]"
          >
            <span>Book Your Stay &bull; ₹500</span>
            <ArrowUpRight className="w-4 h-4 text-[#071912]" />
          </a>

          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded bg-transparent text-[#F7F4EC] border border-[#F7F4EC]/30 hover:bg-[#F7F4EC]/10 transition-all duration-200 active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-[#C89A3D]" />
            <span>Call Us</span>
          </a>
        </div>

        {/* Small reassurance footer */}
        <div className="mt-8 text-xs text-[#F7F4EC]/60 font-light">
          Thana Road, Near Sadar Police Station, Police Bazar, Shillong &bull; Check-in Anytime
        </div>

      </div>
    </section>
  );
};
