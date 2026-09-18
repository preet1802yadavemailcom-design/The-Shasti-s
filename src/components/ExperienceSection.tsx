import React from 'react';
import { ShoppingBag, Utensils, Car, Shield, ArrowUpRight } from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';


export const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      icon: ShoppingBag,
      title: 'Police Bazar Markets',
      desc: 'Within the lively Police Bazar area, bustling with local shopping, handwoven woolens, bamboo crafts, and fresh hill produce.',
    },
    {
      icon: Utensils,
      title: 'Local Cafes & Khasi Delicacies',
      desc: 'Steps away from traditional food stalls, cozy tea joints, authentic momos, and legendary Shillong bakeries.',
    },
    {
      icon: Car,
      title: 'Meghalaya Transit Hub',
      desc: 'Convenient foot access to central shared taxi stands and regional transport connecting Cherrapunji, Dawki, and Mawlynnong.',
    },
    {
      icon: Shield,
      title: 'Secure Neighborhood',
      desc: 'Situated immediately near Sadar Police Station along Thana Road, providing unmatched reassurance day and night.',
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#0A241A] text-[#F7F4EC] relative overflow-hidden" aria-label="Shillong Destination Experience">
      {/* Subtle Pine Forest Ambient Backing */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Destination &amp; Neighborhood
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Stay close to Shillong&apos;s <br />
            <span className="italic font-light">everyday energy.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#F7F4EC]/80 mt-4 font-light leading-relaxed">
            Nestled on Thana Road in central Police Bazar, The Shasti&apos;s Dormitory places you at the very heartbeat of Shillong—where mountain mist meets vibrant street life.
          </p>
        </div>

        {/* Feature Grid: Large Visual + 4 Informational Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Large Shillong Image Showcase */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-lg overflow-hidden border border-[#F7F4EC]/15 h-full min-h-[360px] sm:min-h-[440px] group">
              <img
                src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80"
                alt="Evening mountain market street in Shillong"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-[#071912]/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-[#F7F4EC]">
                <div className="inline-block text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded bg-[#C89A3D] text-[#071912] mb-2">
                  Prime Location
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium mb-1">
                  Heart of Police Bazar
                </h3>
                <p className="text-xs sm:text-sm text-[#F7F4EC]/80 font-light">
                  Step right out of the dormitory into the city’s most energetic market corridors, tea shops, and transport lines.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Informational Blocks */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {experiences.map((exp) => {
              const Icon = exp.icon;
              return (
                <div
                  key={exp.title}
                  className="p-6 rounded-lg bg-[#123B2A]/40 border border-[#F7F4EC]/10 hover:border-[#C89A3D]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#F7F4EC]/10 flex items-center justify-center text-[#C89A3D] mb-4 border border-[#F7F4EC]/15">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[#F7F4EC] mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F7F4EC]/70 leading-relaxed font-light">
                      {exp.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#F7F4EC]/10 text-[11px] uppercase tracking-wider text-[#C89A3D] font-semibold">
                    Verified Location
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Explore CTA */}
        <div className="mt-12 text-center">
          <a
            href={generateQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded border border-[#C89A3D] text-[#C89A3D] hover:bg-[#C89A3D] hover:text-[#071912] transition-all duration-200"
          >
            <span>Ask Us About Local Transport &amp; Sights</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
