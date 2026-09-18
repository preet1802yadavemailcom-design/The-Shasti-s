import React, { useEffect } from 'react';
import { X, ArrowUpRight, Phone, MessageSquare, MapPin } from 'lucide-react';
import { BUSINESS_INFO, generateQuickWhatsAppUrl } from '../data/businessData';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  // Prevent scrolling when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#071912]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#F7F4EC] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
        <div>
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-[#123B2A]/10">
            <div>
              <div className="font-serif text-xl font-bold text-[#123B2A]">
                The Shasti&apos;s
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#4F5E56]">
                Dormitory &bull; Shillong
              </div>
            </div>

            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-full text-[#123B2A] hover:bg-[#123B2A]/10 transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Pricing Highlight */}
          <div className="mt-5 p-3.5 rounded-lg bg-[#123B2A]/5 border border-[#123B2A]/10 flex items-center justify-between">
            <div>
              <div className="text-xs text-[#4F5E56] font-medium">Standard Bunk Bed</div>
              <div className="text-sm font-serif font-bold text-[#123B2A]">Co-ed Dormitory</div>
            </div>
            <div className="text-right">
              <span className="text-base font-bold text-[#C89A3D]">₹500</span>
              <span className="text-xs text-[#4F5E56]"> / night</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 flex flex-col space-y-1">
            {[
              { label: 'Stay & Story', href: '#about' },
              { label: 'Privacy Pods & Lamp', href: '#curtain-simulator' },
              { label: '2D Pod Floorplan', href: '#bunk-floorplan' },
              { label: 'Amenities & Shower', href: '#amenities' },
              { label: 'Trip Budget Math', href: '#budget-calculator' },
              { label: 'Host Guarantees', href: '#host-commitments' },
              { label: 'Transit & Walkability', href: '#transit-guide' },
              { label: 'Location & Map', href: '#location' },
              { label: 'Direct Host FAQ', href: '#faq' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="py-2.5 px-3 rounded text-sm font-medium text-[#1C2923] hover:text-[#123B2A] hover:bg-[#123B2A]/5 transition-colors flex items-center justify-between"
              >
                {link.label}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C89A3D]" />
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Actions & Contact */}
        <div className="pt-6 border-t border-[#123B2A]/10 space-y-3">
          <a
            href="#booking"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold py-3.5 px-4 rounded bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A] transition-colors shadow-sm"
          >
            <span>Book Your Stay</span>
            <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
          </a>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={generateQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded text-xs font-semibold bg-[#25D366]/15 text-[#0F6030] hover:bg-[#25D366]/25 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded text-xs font-semibold bg-[#123B2A]/10 text-[#123B2A] hover:bg-[#123B2A]/15 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Directly
            </a>
          </div>

          <div className="pt-2 flex items-start gap-1.5 text-[11px] text-[#4F5E56]">
            <MapPin className="w-3.5 h-3.5 text-[#C89A3D] shrink-0 mt-0.5" />
            <span>Thana Road, Police Bazar, Shillong</span>
          </div>
        </div>
      </div>
    </div>
  );
};
