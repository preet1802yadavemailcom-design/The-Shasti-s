import React, { useState } from 'react';
import { Footprints, MapPin, ArrowUpRight, Compass, ShieldCheck, Car, Coffee, Trees } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface Destination {
  id: string;
  name: string;
  category: 'Transit' | 'Food' | 'Security' | 'Nature';
  distanceMeters: number;
  walkTime: string;
  highlight: string;
  tip: string;
  icon: React.ComponentType<{ className?: string }>;
  mapsUrl: string;
}

export const WalkabilityRadar: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const destinations: Destination[] = [
    {
      id: 'sadar-ps',
      name: 'Sadar Police Station',
      category: 'Security',
      distanceMeters: 35,
      walkTime: '15 Seconds',
      highlight: 'Direct Landmark & Round-the-Clock Safety',
      tip: 'The safest micro-location in Shillong. Every taxi and local resident knows this exact landmark.',
      icon: ShieldCheck,
      mapsUrl: BUSINESS_INFO.googleMapsDirectionsUrl,
    },
    {
      id: 'guwahati-sumos',
      name: 'Guwahati Sumo & Winger Stand',
      category: 'Transit',
      distanceMeters: 150,
      walkTime: '2 Minutes',
      highlight: 'Main Arrival Drop-Off Point',
      tip: 'When you arrive from Guwahati Paltan Bazar or airport, you drop right here. Walk down Thana Road to The Shasti\'s—no cab needed.',
      icon: Car,
      mapsUrl: 'https://maps.google.com/?q=Police+Bazar+Sumo+Stand+Shillong',
    },
    {
      id: 'sohra-sumos',
      name: 'Cherrapunji (Sohra) Sumo Point',
      category: 'Transit',
      distanceMeters: 230,
      walkTime: '3 Minutes',
      highlight: 'Waterfalls & Caves Departure Hub',
      tip: 'Sumos depart starting 7:00 AM. Wake up, take a hot shower at The Shasti\'s, and hop on without morning traffic.',
      icon: Compass,
      mapsUrl: 'https://maps.google.com/?q=Cherrapunjee+Sumo+Stand+Police+Bazar+Shillong',
    },
    {
      id: 'momo-stalls',
      name: 'Police Bazar Street Food & Momos',
      category: 'Food',
      distanceMeters: 80,
      walkTime: '1 Minute',
      highlight: 'Steaming Momos, Chowmein & Tea',
      tip: 'Vibrant evening food street with hot local Khasi delicacies, momos, and bakeries right around the corner.',
      icon: Coffee,
      mapsUrl: 'https://maps.google.com/?q=Police+Bazar+Food+Street+Shillong',
    },
    {
      id: 'central-circle',
      name: 'Police Bazar Central Circle',
      category: 'Food',
      distanceMeters: 100,
      walkTime: '1.5 Minutes',
      highlight: 'Commercial Heart of Shillong',
      tip: 'ATMs, local telecom SIM shops, woolen handlooms, souvenir stalls, and traditional medical stores.',
      icon: Footprints,
      mapsUrl: 'https://maps.google.com/?q=Police+Bazar+Circle+Shillong',
    },
    {
      id: 'wards-lake',
      name: 'Ward\'s Lake & Botanical Gardens',
      category: 'Nature',
      distanceMeters: 650,
      walkTime: '8 Minutes',
      highlight: 'Peaceful Pine & Lake Walking Path',
      tip: 'Historical colonial lake surrounded by blooming pine trees and wooden bridges. Perfect morning walking retreat.',
      icon: Trees,
      mapsUrl: 'https://maps.google.com/?q=Ward\'s+Lake+Shillong',
    },
  ];

  const categories = ['All', 'Transit', 'Food', 'Security', 'Nature'];

  const filtered = activeCategory === 'All'
    ? destinations
    : destinations.filter(d => d.category === activeCategory);

  const [selectedDest, setSelectedDest] = useState<Destination>(destinations[0]);

  return (
    <section id="walkability-radar" className="py-20 sm:py-28 bg-[#071912] text-[#F7F4EC] relative overflow-hidden" aria-label="Police Bazar Walkability Radar">
      {/* Subtle Radar Wave Grid Texture */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #C89A3D 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Proximity Telemetry &bull; Police Bazar
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Police Bazar <br className="hidden sm:inline" />
            <span className="italic font-light">Walkability Radar</span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F4EC]/80 mt-4 font-light leading-relaxed max-w-xl mx-auto">
            From our doorstep on Thana Road, the entire mountain hub is reachable on foot within seconds. No inner-city taxis, no morning traffic jams.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all ${
                  activeCategory === cat
                    ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D] shadow-md'
                    : 'bg-[#F7F4EC]/10 text-[#F7F4EC] border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20'
                }`}
                role="tab"
                aria-selected={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Responsive Radar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Destination List Grid (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {filtered.map((dest) => {
              const Icon = dest.icon;
              const isSelected = selectedDest.id === dest.id;

              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedDest(dest)}
                  className={`p-4 rounded-xl text-left transition-all duration-200 border group focus:outline-none flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#123B2A] text-[#F7F4EC] border-[#C89A3D] shadow-xl ring-2 ring-[#C89A3D]/30 -translate-y-1'
                      : 'bg-[#0A241A] text-[#F7F4EC] border-[#F7F4EC]/15 hover:border-[#C89A3D]/40 hover:bg-[#123B2A]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3 w-full">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-[#C89A3D] text-[#071912]' : 'bg-[#123B2A] text-[#C89A3D]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-[#C89A3D] block">
                        {dest.walkTime}
                      </span>
                      <span className="text-[10px] text-[#F7F4EC]/60 font-mono">
                        {dest.distanceMeters} meters
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-sm sm:text-base text-[#F7F4EC]">
                      {dest.name}
                    </h3>
                    <p className={`text-[11px] mt-1 line-clamp-1 font-light ${
                      isSelected ? 'text-[#F7F4EC]/90' : 'text-[#F7F4EC]/65'
                    }`}>
                      {dest.highlight}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Proximity Radar Telemetry Card (5 Cols) */}
          <div className="lg:col-span-5 bg-[#F7F4EC] text-[#1C2923] rounded-2xl p-6 sm:p-8 border border-[#123B2A]/15 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#123B2A]/10 text-[10px] uppercase font-mono font-bold text-[#123B2A]">
                  <MapPin className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Doorstep Walk Distance</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#0F6030] bg-[#25D366]/20 px-2.5 py-0.5 rounded-full">
                  Zero Taxi Cost
                </span>
              </div>

              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0A241A] mb-1">
                {selectedDest.name}
              </div>

              <div className="text-xs font-semibold text-[#C89A3D] uppercase tracking-wider mb-4">
                {selectedDest.category} &bull; Walking Time: {selectedDest.walkTime} ({selectedDest.distanceMeters}m)
              </div>

              {/* Progress Bar of Distance */}
              <div className="mb-6">
                <div className="flex justify-between text-[10px] font-mono text-[#4F5E56] mb-1">
                  <span>The Shasti&apos;s Door</span>
                  <span>{selectedDest.walkTime}</span>
                </div>
                <div className="w-full h-2 bg-[#123B2A]/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C89A3D] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((selectedDest.distanceMeters / 700) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#ECE7DA] border border-[#123B2A]/10 text-xs sm:text-sm text-[#4F5E56] leading-relaxed mb-6">
                <div className="font-bold text-[#0A241A] mb-1">Local Mountain Insider Tip:</div>
                <p>{selectedDest.tip}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#123B2A]/10 flex flex-col sm:flex-row items-center gap-3">
              <a
                href={selectedDest.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#123B2A] text-[#F7F4EC] text-xs font-semibold uppercase tracking-wider hover:bg-[#0A241A] transition-colors shadow-sm"
              >
                <span>View Route on Maps</span>
                <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
              </a>

              <a
                href="#booking"
                className="w-full inline-flex items-center justify-center gap-1 py-3 px-4 rounded-xl bg-transparent border border-[#123B2A]/25 text-[#123B2A] text-xs font-semibold uppercase tracking-wider hover:bg-[#123B2A]/5 transition-colors"
              >
                <span>Book Bunk &bull; ₹500</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
