import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Clock } from 'lucide-react';
import { Soundscape } from './Soundscape';
import { useDorm } from '../context/useDorm';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu, isMobileMenuOpen }) => {
  const { state } = useDorm();
  const [isScrolled, setIsScrolled] = useState(false);
  const [timeString, setTimeString] = useState('');

  // Live IST Clock (Shillong Time)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setTimeString(new Intl.DateTimeFormat('en-IN', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out ${
        isScrolled
          ? 'bg-[#F7F4EC]/95 backdrop-blur-md py-3 shadow-[0_4px_20px_rgba(10,36,26,0.06)] border-b border-[#123B2A]/10'
          : 'bg-gradient-to-b from-[#071912]/80 via-[#071912]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Mark */}
          <a
            href="#"
            className="group flex flex-col focus:outline-none"
            aria-label="The Shasti's Dormitory - Back to top"
          >
            <span
              className={`font-serif text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-200 ${
                isScrolled ? 'text-[#123B2A]' : 'text-[#F7F4EC]'
              }`}
            >
              The Shasti&apos;s
            </span>
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.22em] uppercase font-medium transition-colors duration-200 ${
                isScrolled ? 'text-[#4F5E56]' : 'text-[#F7F4EC]/75'
              }`}
            >
              Dormitory &bull; Shillong
            </span>
          </a>

          {/* Center Navigation Links & Live Clock */}
          <div className="hidden lg:flex items-center space-x-6">
            <nav className="flex items-center space-x-6" aria-label="Main Navigation">
              {[
                { label: 'Stay', href: '#about' },
                { label: 'Curtain Pods', href: '#curtain-simulator' },
                { label: 'Amenities', href: '#amenities' },
                { label: 'Trip Math', href: '#budget-calculator' },
                { label: 'Why Shasti’s', href: '#value-comparison' },
                { label: 'Location', href: '#location' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-semibold transition-colors duration-200 hover:text-[#C89A3D] ${
                    isScrolled ? 'text-[#1C2923]' : 'text-[#F7F4EC]/90'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Live Shillong Clock */}
            {timeString && (
              <div
                className={`flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors ${
                  isScrolled
                    ? 'border-[#123B2A]/15 bg-[#123B2A]/5 text-[#123B2A]'
                    : 'border-white/15 bg-white/10 text-[#F7F4EC]/90'
                }`}
              >
                <Clock className="w-3 h-3 text-[#C89A3D]" />
                <span>SHL {timeString}</span>
              </div>
            )}
          </div>

          {/* Right Action: Soundscape & Rate & Book Now Button */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Ambient Soundscape Toggle with Mode Presets */}
            {state.sectionVisibility.soundscape && <Soundscape isScrolled={isScrolled} />}

            <div
              className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 font-medium ${
                isScrolled
                  ? 'border-[#123B2A]/15 bg-[#123B2A]/5 text-[#123B2A]'
                  : 'border-[#F7F4EC]/20 bg-[#F7F4EC]/10 text-[#F7F4EC]'
              }`}
            >
              <span className="font-semibold text-[#C89A3D]">₹{state.pricePerNight}</span> / night
            </div>

            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold px-4 py-2.5 rounded bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A] transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98]"
            >
              Book Now
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C89A3D]" />
            </a>
          </div>

          {/* Mobile Right Controls: Soundscape + Rate Pill + Hamburger */}
          <div className="flex sm:hidden items-center space-x-2">
            {state.sectionVisibility.soundscape && <Soundscape isScrolled={isScrolled} />}

            <a
              href="#booking"
              className="text-[11px] font-medium px-2 py-1 rounded border border-[#C89A3D]/40 bg-[#C89A3D]/10 text-[#C89A3D]"
            >
              ₹{state.pricePerNight}/nt
            </a>

            <button
              onClick={onOpenMobileMenu}
              type="button"
              className={`p-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#C89A3D] ${
                isScrolled ? 'text-[#123B2A] hover:bg-[#123B2A]/5' : 'text-[#F7F4EC] hover:bg-white/10'
              }`}
              aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
