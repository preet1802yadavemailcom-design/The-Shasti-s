import React, { useState, useMemo } from 'react';
import { DoorOpen, ArrowUpRight, ShieldCheck, Zap, Moon, Sparkles, MapPin } from 'lucide-react';
import { useDorm } from '../context/useDorm';

interface Pod {
  id: string;
  name: string;
  level: 'Lower Bunk' | 'Upper Bunk';
  perk: string;
  status: 'Available' | 'Reserved';
  xPos: number;
  yPos: number;
}

const DEFAULT_PERKS: Record<number, string> = {
  1: 'Direct floor access & luggage space',
  2: 'Top-level solitude & reading nook',
  3: 'Closest to bedside window draft',
  4: 'High privacy ceiling clearance',
  5: 'Quiet corner pod & dual socket',
  6: 'Maximum acoustic seclusion',
  7: 'Easy access to hot shower hallway',
  8: 'Top bunk overlooking pine light',
  9: 'Spacious lower level clearance',
  10: 'Corner upper sanctuary',
};

export const BunkFloorplan: React.FC = () => {
  const { state } = useDorm();

  const pods: Pod[] = useMemo(() => {
    return state.bunks.map((bunk, idx) => {
      const isUpper = bunk.tier === 'Upper';
      const perk = DEFAULT_PERKS[bunk.id] || (isUpper ? 'Upper level quiet pod with dedicated lamp & plug' : 'Lower level spacious bunk with under-bed storage');
      return {
        id: `pod-${String(bunk.id).padStart(2, '0')}`,
        name: bunk.name,
        level: isUpper ? 'Upper Bunk' : 'Lower Bunk',
        perk,
        status: bunk.status === 'booked' ? 'Reserved' : 'Available',
        xPos: Math.floor(idx / 2) + 1,
        yPos: (idx % 2) + 1,
      };
    });
  }, [state.bunks]);

  const [selectedPodId, setSelectedPodId] = useState<string>('pod-01');
  const selectedPod = pods.find(p => p.id === selectedPodId) || pods[0] || {
    id: 'pod-01',
    name: 'Pod 01',
    level: 'Lower Bunk' as const,
    perk: 'Direct floor access & luggage space',
    status: 'Available' as const,
    xPos: 1,
    yPos: 1,
  };

  return (
    <section id="floorplan" className="py-20 sm:py-28 bg-[#071912] text-[#F7F4EC] relative overflow-hidden" aria-label="Interactive Dormitory Floorplan">
      {/* Blueprint Grid Texture */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #C89A3D 1px, transparent 1px), linear-gradient(to bottom, #C89A3D 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Architectural Room Blueprint
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Interactive Dormitory <br className="hidden sm:inline" />
            <span className="italic font-light">Pod Floorplan</span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F4EC]/80 mt-4 font-light leading-relaxed max-w-xl mx-auto">
            Click on any pod in our schematic layout to inspect its exact position, level, and individual perks. Fixed ₹500/night for any pod you choose.
          </p>
        </div>

        {/* 2D Architectural Schematic Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Schematic Blueprint Canvas (Left 8 Cols) */}
          <div className="lg:col-span-8 bg-[#0A241A] rounded-2xl p-6 sm:p-8 border border-[#C89A3D]/30 shadow-2xl relative">
            
            {/* Blueprint Header / Top Telemetry */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#F7F4EC]/15 mb-6 text-xs">
              <div className="flex items-center gap-2 font-mono text-[#C89A3D]">
                <MapPin className="w-3.5 h-3.5" />
                <span>LEVEL 1 &bull; DORMITORY WING &bull; THANA ROAD</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-[#F7F4EC]/75">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25D366]" /> Available
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#C89A3D]" /> Selected
                </span>
              </div>
            </div>

            {/* Room Schematic Layout */}
            <div className="relative border-2 border-dashed border-[#F7F4EC]/20 rounded-xl p-6 sm:p-8 bg-[#071912]/60">
              
              {/* Security Entry Door Marker */}
              <div className="absolute -top-3 left-8 bg-[#C89A3D] text-[#071912] px-3 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                <DoorOpen className="w-3 h-3" />
                <span>Main Entry &bull; 24/7 Monitored</span>
              </div>

              {/* Hot Showers & Washrooms Marker (Right Side) */}
              <div className="absolute -bottom-3 right-8 bg-[#123B2A] text-[#F7F4EC] border border-[#C89A3D]/40 px-3 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider">
                Steaming Hot Showers &rarr;
              </div>

              {/* Bunk Pods Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 my-4">
                {pods.map((pod) => {
                  const isSelected = selectedPod.id === pod.id;
                  const isUpper = pod.level === 'Upper Bunk';

                  return (
                    <button
                      key={pod.id}
                      type="button"
                      onClick={() => setSelectedPodId(pod.id)}
                      className={`relative p-3.5 sm:p-4 rounded-xl text-left transition-all duration-200 border group focus:outline-none ${
                        isSelected
                          ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D] shadow-xl scale-105 ring-4 ring-[#C89A3D]/30 z-20'
                          : 'bg-[#123B2A]/50 text-[#F7F4EC] border-[#F7F4EC]/15 hover:border-[#C89A3D]/60 hover:bg-[#123B2A]'
                      }`}
                    >
                      {/* Bunk Level Badge */}
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[9px] uppercase font-mono tracking-wider font-bold ${
                          isSelected ? 'text-[#071912]/80' : isUpper ? 'text-[#C89A3D]' : 'text-[#25D366]'
                        }`}>
                          {isUpper ? 'Upper' : 'Lower'}
                        </span>
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#071912]' : pod.status === 'Reserved' ? 'bg-[#EF4444]' : 'bg-[#25D366]'}`} />
                      </div>

                      {/* Pod Name */}
                      <div className="font-serif font-bold text-base sm:text-lg">
                        {pod.name}
                      </div>

                      <div className={`text-[10px] mt-1 line-clamp-1 font-light ${
                        isSelected ? 'text-[#071912]/80' : 'text-[#F7F4EC]/60'
                      }`}>
                        {pod.status === 'Reserved' ? 'Booked' : 'Available'}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Central Walkway Line */}
              <div className="my-6 border-t border-dashed border-[#C89A3D]/20 text-center relative">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0A241A] px-3 text-[10px] font-mono text-[#F7F4EC]/50 uppercase tracking-widest">
                  Wide Central Walkway &bull; Quiet Zone
                </span>
              </div>

            </div>

            {/* Bottom Blueprint Note */}
            <div className="mt-4 flex items-center justify-between text-[11px] text-[#F7F4EC]/60 font-light">
              <span>* Each pod is equipped with full blackout privacy curtains, reading lamp, and charging plug.</span>
              <span className="font-mono text-[#C89A3D]">All Pods: ₹{state.pricePerNight || 500}/night</span>
            </div>

          </div>

          {/* Pod Inspection Card (Right 4 Cols) */}
          <div className="lg:col-span-4 bg-[#F7F4EC] rounded-2xl p-6 sm:p-7 text-[#1C2923] border border-[#123B2A]/15 shadow-2xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-[#123B2A] bg-[#123B2A]/10 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span>Selected Pod Inspection</span>
            </div>

            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0A241A] mb-1">
              {selectedPod.name}
            </div>

            <div className="text-xs font-semibold text-[#C89A3D] uppercase tracking-wider mb-4">
              {selectedPod.level} &bull; Co-Ed Dormitory
            </div>

            <div className="p-3.5 rounded-xl bg-[#ECE7DA] border border-[#123B2A]/10 text-xs text-[#4F5E56] mb-5 leading-relaxed">
              <span className="font-bold text-[#123B2A]">Key Distinction:</span> {selectedPod.perk}.
            </div>

            <div className="space-y-2.5 py-4 border-y border-[#123B2A]/10 text-xs mb-6">
              <div className="flex items-center gap-2 text-[#123B2A] font-medium">
                <Moon className="w-3.5 h-3.5 text-[#C89A3D]" />
                <span>Full Blackout Privacy Curtain</span>
              </div>
              <div className="flex items-center gap-2 text-[#123B2A] font-medium">
                <Zap className="w-3.5 h-3.5 text-[#C89A3D]" />
                <span>Bedside Electrical Socket &amp; Lamp</span>
              </div>
              <div className="flex items-center gap-2 text-[#123B2A] font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F6030]" />
                <span>Under-bed Luggage Provision</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#4F5E56]">Nightly Rate</div>
                <div className="font-serif text-2xl font-bold text-[#123B2A]">₹{state.pricePerNight || 500}</div>
              </div>
              {selectedPod.status === 'Reserved' ? (
                <span className="text-xs text-[#DC2626] font-bold bg-[#EF4444]/20 px-2.5 py-1 rounded-full">
                  Reserved Tonight
                </span>
              ) : (
                <span className="text-xs text-[#0F6030] font-bold bg-[#25D366]/20 px-2.5 py-1 rounded-full">
                  Available Tonight
                </span>
              )}
            </div>

            <a
              href="#booking"
              className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-md ${
                selectedPod.status === 'Reserved'
                  ? 'bg-[#4F5E56] text-[#F7F4EC] hover:bg-[#1C2923]'
                  : 'bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A]'
              }`}
            >
              <span>{selectedPod.status === 'Reserved' ? 'Inquire for Next Dates' : `Select ${selectedPod.name} in Booking`}</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
