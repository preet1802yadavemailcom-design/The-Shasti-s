import React, { useState } from 'react';
import { Sparkles, Shield, Zap, Moon, Luggage, ArrowRight } from 'lucide-react';


interface Hotspot {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  xPercent: number; // For hotspot pin position
  yPercent: number;
}

export const BunkExplorer: React.FC = () => {
  const hotspots: Hotspot[] = [
    {
      id: 'curtains',
      number: '01',
      title: 'Full Privacy Curtains',
      subtitle: 'Your personal private pod',
      description: 'Durable, high-coverage blackout curtains fitted on every single bunk bed. Pull closed to create your own quiet, enclosed haven in the co-ed dormitory.',
      icon: Moon,
      badge: 'On Every Bed',
      xPercent: 32,
      yPercent: 45,
    },
    {
      id: 'charging',
      number: '02',
      title: 'Individual Power & Light',
      subtitle: 'Dedicated bedside utilities',
      description: 'Keep your phone, camera, and laptop charged overnight with individual electrical sockets and soft reading lights installed right by your pillow.',
      icon: Zap,
      badge: 'Bedside Socket',
      xPercent: 78,
      yPercent: 35,
    },
    {
      id: 'bedding',
      number: '03',
      title: 'Warm Mountain Linens',
      subtitle: 'Comfort in Shillong chill',
      description: 'Clean, sanitized mattress, fresh cotton sheets, and warm mountain blankets to keep you snug through Shillong’s crisp misty evenings.',
      icon: Sparkles,
      badge: 'Sanitized Daily',
      xPercent: 55,
      yPercent: 65,
    },
    {
      id: 'storage',
      number: '04',
      title: 'Secure Luggage Space',
      subtitle: 'Ample room for backpacks',
      description: 'Generous designated under-bed storage space for trekking rucksacks, suitcases, and travel essentials, keeping walkways clutter-free.',
      icon: Luggage,
      badge: 'Under-bed Storage',
      xPercent: 28,
      yPercent: 82,
    },
    {
      id: 'security',
      number: '05',
      title: '24/7 Monitored Floor',
      subtitle: 'Round-the-clock safety',
      description: 'Attentive on-site staff and secure entry door right by Sadar Police Station ensure solo travellers, women, and students rest in complete comfort.',
      icon: Shield,
      badge: 'Round-the-clock',
      xPercent: 88,
      yPercent: 75,
    },
  ];

  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(hotspots[0]);

  return (
    <section id="bunk-explorer" className="py-20 sm:py-28 bg-[#0A241A] text-[#F7F4EC] relative overflow-hidden" aria-label="Interactive Bunk Tour">
      {/* Background Ambience */}
      <div className="absolute inset-0 film-grain opacity-20 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#123B2A] rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Interactive Bed Sanctuary
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Inside Your <span className="italic font-light">Curtained Bunk</span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F4EC]/80 mt-4 font-light leading-relaxed max-w-xl mx-auto">
            At ₹500/night, we have engineered thoughtful privacy and mountain warmth into every single bunk bed. Tap the interactive points to explore.
          </p>
        </div>

        {/* Explorer Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left / Main: Interactive Image Frame with Pulsing Hotspot Pins */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-[#F7F4EC]/20 shadow-2xl bg-[#071912] group">
              <img
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85"
                alt="Co-ed dormitory bed with privacy curtains closed for rest"
                className="w-full h-[400px] sm:h-[500px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-[#071912]/30 to-transparent pointer-events-none" />

              {/* Hotspot Pins Placed on Image */}
              {hotspots.map((spot) => {
                const isSelected = activeHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot)}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group/pin focus:outline-none`}
                    aria-label={`Hotspot ${spot.number}: ${spot.title}`}
                  >
                    <span className="relative flex h-8 w-8 items-center justify-center">
                      {/* Pulsing ring */}
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isSelected ? 'bg-[#C89A3D]' : 'bg-white/60'
                        }`}
                      />
                      {/* Main pin badge */}
                      <span
                        className={`relative inline-flex rounded-full h-7 w-7 items-center justify-center text-xs font-bold transition-transform shadow-lg ${
                          isSelected
                            ? 'bg-[#C89A3D] text-[#071912] scale-110 ring-4 ring-[#C89A3D]/40'
                            : 'bg-[#F7F4EC] text-[#071912] hover:scale-110'
                        }`}
                      >
                        {spot.number}
                      </span>
                    </span>
                  </button>
                );
              })}

              {/* Active Hotspot Caption Floating on Image Bottom */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#071912]/90 backdrop-blur-md border border-[#F7F4EC]/15 text-[#F7F4EC]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#C89A3D] uppercase tracking-wider">
                      Point {activeHotspot.number}
                    </span>
                    <span className="text-xs text-[#F7F4EC]/60">&bull; {activeHotspot.badge}</span>
                  </div>
                  <span className="text-[10px] text-[#C89A3D] uppercase tracking-widest font-semibold">
                    Standard in ₹500/night
                  </span>
                </div>
                <div className="font-serif text-lg font-bold mt-1 text-[#F7F4EC]">
                  {activeHotspot.title}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Detailed Feature Cards / Selection List */}
          <div className="lg:col-span-5 space-y-3">
            {hotspots.map((spot) => {
              const Icon = spot.icon;
              const isSelected = activeHotspot.id === spot.id;

              return (
                <div
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot)}
                  className={`p-4 sm:p-5 rounded-xl transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#123B2A] border-[#C89A3D] shadow-lg translate-x-1'
                      : 'bg-[#123B2A]/30 border-[#F7F4EC]/10 hover:bg-[#123B2A]/60'
                  }`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveHotspot(spot);
                    }
                  }}
                  aria-selected={isSelected}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#C89A3D] text-[#071912]'
                          : 'bg-[#F7F4EC]/10 text-[#C89A3D]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-serif text-base sm:text-lg font-bold text-[#F7F4EC] truncate">
                          {spot.title}
                        </h3>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-[#C89A3D] shrink-0">
                          {spot.number}
                        </span>
                      </div>

                      <p className="text-xs text-[#F7F4EC]/75 leading-relaxed font-light">
                        {spot.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Direct Booking Callout */}
            <div className="pt-3">
              <a
                href="#booking"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#C89A3D] text-[#071912] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#E0B45C] transition-colors shadow-md"
              >
                <span>Reserve Your Bunk Pod Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
