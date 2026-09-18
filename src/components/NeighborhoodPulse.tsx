import React, { useState } from 'react';
import { Sun, Mountain, Moon, Coffee, MapPin, ArrowUpRight } from 'lucide-react';


interface TimeSegment {
  time: string;
  tag: string;
  title: string;
  location: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  image: string;
}

export const NeighborhoodPulse: React.FC = () => {
  const schedule: TimeSegment[] = [
    {
      time: '07:30 AM',
      tag: 'Morning Mist',
      title: 'Steaming Shower & Hillside Chai',
      location: 'The Shasti\'s & Thana Road Corners',
      description: 'Wake up to the cool mountain breeze. Step into our reliable hot shower, then walk out into Thana Road for freshly brewed spiced tea and warm Shillong breakfast.',
      icon: Coffee,
      accentColor: '#C89A3D',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    },
    {
      time: '10:00 AM',
      tag: 'Meghalaya Expeditions',
      title: 'Gateway to Cherrapunji & Dawki',
      location: 'Police Bazar Central Taxi Stands',
      description: 'Central Police Bazar is the primary transit nerve center of Shillong. Catch direct shared sumos or hire private cabs to Cherrapunji waterfalls, Dawki Umngot river, and living root bridges.',
      icon: Mountain,
      accentColor: '#25D366',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    },
    {
      time: '05:30 PM',
      tag: 'Evening Bazaar',
      title: 'Street Energy, Momos & Woolens',
      location: 'Police Bazar Main Corridor',
      description: 'As twilight falls over the hills, Police Bazar turns luminous with street food stalls, steaming momo corners, local Khasi bakeries, and vibrant shopping for handloom woolens.',
      icon: Sun,
      accentColor: '#E0B45C',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    },
    {
      time: '10:00 PM',
      tag: 'Night Haven',
      title: 'Guarded Peace & Curtained Sleep',
      location: 'The Shasti\'s Dormitory (Near Sadar PS)',
      description: 'Return home with peace of mind. Located immediately beside Sadar Police Station with 24/7 staff on duty, draw your private bed curtain for undisturbed mountain rest.',
      icon: Moon,
      accentColor: '#A87D26',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const current = schedule[activeIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#ECE7DA]/60 border-t border-[#123B2A]/10 relative" aria-label="Police Bazar 24 Hours Guide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Location Advantage
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            24 Hours with The Shasti&apos;s <br />
            <span className="italic font-light">as Your Mountain Base</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-4 font-normal leading-relaxed">
            Experience why being located in Police Bazar beside Sadar Police Station is the ultimate strategic hub for travellers in Meghalaya.
          </p>
        </div>

        {/* Interactive Timeline Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {schedule.map((segment, idx) => {
            const Icon = segment.icon;
            const isSelected = activeIndex === idx;

            return (
              <button
                key={segment.time}
                onClick={() => setActiveIndex(idx)}
                className={`p-4 rounded-xl text-left transition-all duration-200 border focus:outline-none ${
                  isSelected
                    ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-md -translate-y-1'
                    : 'bg-[#F7F4EC] text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#C89A3D]' : 'text-[#4F5E56]'}`}>
                    {segment.time}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-[#C89A3D]' : 'text-[#123B2A]'}`} />
                </div>
                <div className="text-sm font-serif font-bold truncate">
                  {segment.tag}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Timeframe Showcase Banner */}
        <div className="bg-[#F7F4EC] rounded-2xl overflow-hidden border border-[#123B2A]/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          {/* Left: Narrative Details */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs uppercase tracking-widest font-mono font-bold text-[#C89A3D] bg-[#123B2A] px-3 py-1 rounded">
                  {current.time}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4F5E56]">
                  {current.tag}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A241A] tracking-tight mb-3">
                {current.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-[#123B2A] font-medium mb-5">
                <MapPin className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />
                <span>{current.location}</span>
              </div>

              <p className="text-sm sm:text-base text-[#4F5E56] leading-relaxed font-light">
                {current.description}
              </p>
            </div>

            <div className="pt-8 mt-6 border-t border-[#123B2A]/10 flex items-center justify-between">
              <div className="text-xs text-[#123B2A] font-semibold">
                Base Camp: The Shasti&apos;s Dormitory &bull; ₹500/night
              </div>

              <a
                href="#booking"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-bold text-[#123B2A] hover:text-[#C89A3D] transition-colors"
              >
                <span>Reserve Stay</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Atmosphere Photo */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#071912]">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071912]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-lg bg-[#071912]/80 backdrop-blur-md border border-[#F7F4EC]/15 text-[#F7F4EC] text-xs font-light">
              Within walking distance of Thana Road &bull; Police Bazar
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
