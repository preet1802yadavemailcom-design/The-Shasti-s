import React, { useState } from 'react';
import { AMENITIES } from '../data/businessData';
import { ShieldCheck, Sparkles, Flame, Wifi, Car, MapPin, ChevronRight, Check, Thermometer, Gauge } from 'lucide-react';


export const Amenities: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(AMENITIES[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Sparkles':
        return Sparkles;
      case 'Flame':
        return Flame;
      case 'Wifi':
        return Wifi;
      case 'Car':
        return Car;
      case 'MapPin':
      default:
        return MapPin;
    }
  };

  const getSimulatorWidget = (id: string) => {
    switch (id) {
      case 'security':
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-[#25D366]/30">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]" />
            </div>
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-[#25D366] font-bold">
                Radar Active &bull; Monitored 24/7
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Directly beside Sadar Police Station
              </div>
            </div>
          </div>
        );
      case 'curtains':
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-[#C89A3D]/40">
            <Sparkles className="w-4 h-4 text-[#C89A3D] shrink-0" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-[#C89A3D] font-bold">
                Blackout Rating: 100% Pod Isolation
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Heavy-duty curtain on every bed
              </div>
            </div>
          </div>
        );
      case 'shower':
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-orange-500/40">
            <Thermometer className="w-4 h-4 text-orange-400 shrink-0" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-orange-400 font-bold">
                Continuous Mountain Geyser: 42°C
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Steaming hot water in Shillong chill
              </div>
            </div>
          </div>
        );
      case 'wifi':
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-blue-500/40">
            <Gauge className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-blue-400 font-bold">
                High-Speed Fiber: 95 Mbps Low Ping
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Seamless work, streaming, and calls
              </div>
            </div>
          </div>
        );
      case 'parking':
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-[#C89A3D]/40">
            <Car className="w-4 h-4 text-[#C89A3D] shrink-0" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-[#C89A3D] font-bold">
                Dedicated Parking Access
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Rare vehicle convenience in Police Bazar
              </div>
            </div>
          </div>
        );
      case 'location':
      default:
        return (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#071912] text-[#F7F4EC] border border-[#25D366]/40">
            <MapPin className="w-4 h-4 text-[#25D366] shrink-0" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-mono tracking-wider text-[#25D366] font-bold">
                Walking Proximity: ~30 Seconds
              </div>
              <div className="text-xs font-medium text-[#F7F4EC]/90">
                Thana Road to Police Bazar circle
              </div>
            </div>
          </div>
        );
    }
  };

  const getWatermark = (id: string) => {
    switch (id) {
      case 'security':
        return '24/7 GUARD';
      case 'curtains':
        return 'BLACKOUT';
      case 'shower':
        return 'HOT STEAM';
      case 'wifi':
        return 'FAST WI-FI';
      case 'parking':
        return 'PARKING';
      case 'location':
      default:
        return 'POLICE BAZAR';
    }
  };

  return (
    <section id="amenities" className="py-20 sm:py-28 bg-[#F7F4EC] relative overflow-hidden" aria-label="Curated Amenities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Essential Conveniences &bull; Verified Standards
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Everything you need. <br />
            <span className="italic font-light">Nothing unnecessary.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-4 font-normal leading-relaxed">
            Thoughtfully provided amenities at ₹500/night so you can rest comfortably and experience Shillong with total peace of mind. Tap any feature to inspect its live verification standard.
          </p>
        </div>

        {/* Interactive Feature Rows */}
        <div className="border-t border-[#123B2A]/15 divide-y divide-[#123B2A]/10">
          {AMENITIES.map((item) => {
            const Icon = getIcon(item.iconName);
            const isActive = activeId === item.id;
            const watermark = getWatermark(item.id);

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(isActive ? '' : item.id)}
                className={`group relative py-7 sm:py-9 px-4 sm:px-8 transition-all duration-300 cursor-pointer rounded-xl overflow-hidden ${
                  isActive
                    ? 'bg-[#123B2A]/5 border-l-4 border-l-[#C89A3D] shadow-xs'
                    : 'hover:bg-[#123B2A]/[0.02] border-l-4 border-l-transparent'
                }`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(isActive ? '' : item.id);
                  }
                }}
                aria-expanded={isActive}
              >
                {/* Typographic Watermark on Hover/Active */}
                <div
                  className={`absolute right-4 bottom-1 font-serif text-6xl sm:text-8xl font-black text-[#123B2A]/[0.04] pointer-events-none select-none transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                  aria-hidden="true"
                >
                  {watermark}
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left: Number & Title */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-serif text-xl sm:text-3xl font-light text-[#C89A3D] w-8">
                      {item.number}
                    </span>

                    <div className="w-12 h-12 rounded-full bg-[#123B2A]/8 flex items-center justify-center shrink-0 border border-[#123B2A]/15 text-[#123B2A] group-hover:bg-[#123B2A] group-hover:text-[#F7F4EC] transition-colors duration-300 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#0A241A] tracking-tight">
                        {item.title}
                      </h3>
                      {item.badge && (
                        <span className="inline-block md:hidden text-[10px] uppercase tracking-wider font-semibold text-[#C89A3D] mt-0.5">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Middle: Live Simulator Widget for Active Item */}
                  <div className="lg:w-72">
                    {getSimulatorWidget(item.id)}
                  </div>

                  {/* Right: Description & Badge */}
                  <div className="flex items-center justify-between lg:justify-end gap-6 lg:max-w-xs pl-12 lg:pl-0">
                    <p className="text-xs sm:text-sm text-[#4F5E56] leading-relaxed font-normal">
                      {item.description}
                    </p>

                    <ChevronRight
                      className={`w-4 h-4 text-[#C89A3D] transition-transform duration-300 shrink-0 ${
                        isActive ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Value Reassurance Banner */}
        <div className="mt-14 p-6 sm:p-7 rounded-xl bg-[#ECE7DA] border border-[#123B2A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-full bg-[#0A241A] flex items-center justify-center text-[#C89A3D] shrink-0 shadow-sm">
              <Check className="w-4 h-4 text-[#C89A3D]" />
            </div>
            <div className="text-xs sm:text-sm text-[#1C2923]">
              <span className="font-bold text-[#0A241A]">Co-ed accommodation &bull; 24/7 Security</span> &bull; Welcoming solo women/men, trekking groups, and remote professionals with honest mountain care.
            </div>
          </div>

          <a
            href="#booking"
            className="text-xs uppercase tracking-widest font-bold text-[#123B2A] hover:text-[#C89A3D] transition-colors shrink-0 underline underline-offset-4"
          >
            Check Bed Availability &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
