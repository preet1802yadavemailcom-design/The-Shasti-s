import React from 'react';
import { MapPin, Phone, ArrowUp, IndianRupee, ShieldCheck, Lock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05130D] text-[#F7F4EC] border-t border-[#F7F4EC]/10 pt-16 pb-12 relative z-10" aria-label="Site Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F4EC]/10">
          
          {/* Brand & Mission (Col 1-5) */}
          <div className="md:col-span-5">
            <div className="font-serif text-2xl font-bold tracking-tight text-[#F7F4EC] mb-1">
              {BUSINESS_INFO.brand}
            </div>
            <div className="text-[10px] tracking-[0.22em] uppercase text-[#C89A3D] font-semibold mb-4">
              Police Bazar &bull; Shillong &bull; Meghalaya
            </div>
            <p className="text-xs sm:text-sm text-[#F7F4EC]/75 max-w-sm leading-relaxed font-light mb-6">
              Comfortable, clean, and secure co-ed dormitory accommodation in the heart of Shillong. Welcoming backpackers, tourists, students, and professionals at ₹500/night.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#C89A3D] bg-[#123B2A]/40 px-3 py-1.5 rounded border border-[#C89A3D]/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>24/7 Security &bull; Anytime Check-in</span>
            </div>
          </div>

          {/* Quick Navigation Links (Col 6-8) */}
          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C89A3D] mb-4">
              Explore
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { label: 'Stay & Story', href: '#about' },
                { label: 'Photo Gallery', href: '#gallery' },
                { label: 'Amenities', href: '#amenities' },
                { label: 'Shillong Experience', href: '#experience' },
                { label: 'Location & Map', href: '#location' },
                { label: 'Book Your Stay (Web & WhatsApp)', href: '#/book' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#F7F4EC]/75 hover:text-[#C89A3D] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact Info (Col 9-12) */}
          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C89A3D] mb-4">
              Location &amp; Contact
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#F7F4EC]/80 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C89A3D] shrink-0 mt-0.5" />
                <span>
                  Thana Road, Near Sadar Police Station, <br />
                  Police Bazar, Shillong, Meghalaya 793001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C89A3D] shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="hover:text-[#C89A3D] transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <IndianRupee className="w-4 h-4 text-[#C89A3D] shrink-0" />
                <span className="font-semibold text-[#F7F4EC]">₹500 per night</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Host Console & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F4EC]/60">
          <div>
            &copy; 2026 The Shasti&apos;s Dormitory. All Rights Reserved. &middot; Designed &amp; Developed by PreetBeacon Ecosystem
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#/admin"
              className="inline-flex items-center gap-1.5 text-xs text-[#C89A3D]/70 hover:text-[#C89A3D] transition-colors py-1 px-2.5 rounded-full bg-white/[0.04] hover:bg-white/10 font-mono border border-white/10"
            >
              <Lock className="w-3 h-3 text-[#C89A3D]" />
              <span>Host Console</span>
            </a>

            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center gap-1.5 text-xs text-[#F7F4EC]/75 hover:text-[#C89A3D] transition-colors focus:outline-none cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
