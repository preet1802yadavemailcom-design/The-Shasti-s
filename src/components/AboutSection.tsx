import React, { useState } from 'react';
import { Phone, MessageSquare, Check, ShieldCheck, Wifi, Users, Compass, BookOpen, Sparkles } from 'lucide-react';

import { BUSINESS_INFO, generateQuickWhatsAppUrl } from '../data/businessData';

interface Persona {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  description: string;
  keyPerks: string[];
}

export const AboutSection: React.FC = () => {
  const personas: Persona[] = [
    {
      id: 'solo',
      label: 'Solo Backpacker',
      icon: Compass,
      tagline: 'Safe, private, and social without the chaos',
      description: 'Travelling across Meghalaya on your own? Pull your full blackout curtain closed for total solitude, or step out into the common room to swap trail stories with fellow explorers.',
      keyPerks: ['Guarded 24/7 beside Sadar Police Station', 'Full privacy curtain cocoon', 'Welcoming solo women & men'],
    },
    {
      id: 'group',
      label: 'Trekking Group',
      icon: Users,
      tagline: 'Adjacent bunks & instant morning cabs',
      description: 'Heading out to explore Cherrapunji waterfalls or Mawlynnong living root bridges? Reserve a cluster of adjacent bunks together at ₹500/person, right next to the central sumo stands.',
      keyPerks: ['Book 2–10 bunks side-by-side', 'Steps from central sumo & taxi points', 'Under-bed storage for large rucksacks'],
    },
    {
      id: 'nomad',
      label: 'Remote Professional',
      icon: Wifi,
      tagline: 'High-speed fiber & bedside charging',
      description: 'Work comfortably while stationed in the hills. Dedicated bedside electrical sockets, reliable Wi-Fi, and a tranquil atmosphere designed for focus.',
      keyPerks: ['Stable high-speed wireless internet', 'Dedicated power socket by your pillow', 'Quiet night rest policy'],
    },
    {
      id: 'student',
      label: 'Student / Budget Seeker',
      icon: BookOpen,
      tagline: 'Unbeatable ₹500 transparent rate',
      description: 'Visiting Shillong for university exams, competitive tests, or budget mountain getaways. Clean, well-kept facilities with zero hidden charges or surge pricing.',
      keyPerks: ['Fixed ₹500 per night all season', 'Hot showers included', 'Walk to affordable local Khasi eateries'],
    },
  ];

  const [activePersona, setActivePersona] = useState<Persona>(personas[0]);

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F7F4EC] relative" aria-label="About The Shasti's Dormitory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Story & Interactive Personas */}
          <div className="lg:col-span-7">
            {/* Section Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
                About The Shasti&apos;s
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12] mb-6">
              Your comfortable base <br className="hidden sm:inline" />
              <span className="italic font-light">in the heart of Shillong.</span>
            </h2>

            {/* Narrative Copy */}
            <div className="space-y-4 text-base sm:text-lg text-[#4F5E56] font-normal leading-relaxed mb-8">
              <p>
                The Shasti&apos;s Dormitory is a well-maintained co-ed accommodation situated directly on Thana Road in central Police Bazar, Shillong. We believe mountain hospitality should be honest, secure, and accessible to everyone at ₹500/night.
              </p>
            </div>

            {/* Interactive Persona Selector (Who Are You Travelling As?) */}
            <div className="mt-8 pt-6 border-t border-[#123B2A]/15">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs uppercase tracking-wider font-bold text-[#0A241A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Choose Your Travel Style:</span>
                </div>
                <span className="text-[11px] text-[#4F5E56] font-mono">Tap to personalize</span>
              </div>

              {/* Persona Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                {personas.map((persona) => {
                  const Icon = persona.icon;
                  const isSelected = activePersona.id === persona.id;
                  return (
                    <button
                      key={persona.id}
                      onClick={() => setActivePersona(persona)}
                      type="button"
                      className={`p-2.5 rounded-lg text-left transition-all border ${
                        isSelected
                          ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-xs ring-2 ring-[#C89A3D]/40'
                          : 'bg-white text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-[#C89A3D]' : 'text-[#123B2A]'}`} />
                      <div className="text-xs font-bold truncate">{persona.label}</div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Persona Benefit Box */}
              <div className="p-5 rounded-xl bg-[#ECE7DA] border border-[#123B2A]/15 animate-in fade-in duration-200">
                <div className="font-serif text-lg font-bold text-[#0A241A] mb-1">
                  {activePersona.tagline}
                </div>
                <p className="text-xs sm:text-sm text-[#4F5E56] leading-relaxed mb-4">
                  {activePersona.description}
                </p>

                <div className="space-y-1.5">
                  {activePersona.keyPerks.map((perk) => (
                    <div key={perk} className="flex items-center gap-2 text-xs text-[#0A241A] font-medium">
                      <Check className="w-3.5 h-3.5 text-[#0F6030] shrink-0" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Inquiries Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-8">
              <a
                href={generateQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded bg-[#123B2A] text-[#F7F4EC] hover:bg-[#0A241A] transition-all duration-200 shadow-sm hover:shadow"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded bg-transparent text-[#123B2A] border border-[#123B2A]/25 hover:bg-[#123B2A]/5 transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-[#123B2A]" />
                <span>Call +91 99573 94551</span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Photography Showcase with Brass Brackets */}
          <div className="lg:col-span-5">
            <div className="relative corner-brackets">
              {/* Main Photo Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[#123B2A]/15 shadow-2xl bg-[#0A241A] group">
                <img
                  src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80"
                  alt="Co-ed dormitory interior with clean wooden bunks and privacy curtains"
                  className="w-full h-[460px] sm:h-[540px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071912]/90 via-transparent to-transparent pointer-events-none" />

                {/* Floating Rate & Location Badge */}
                <div className="absolute bottom-5 left-5 right-5 p-5 rounded-xl bg-[#F7F4EC]/95 backdrop-blur-md border border-[#123B2A]/10 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] tracking-widest uppercase font-bold text-[#4F5E56]">
                        Police Bazar &bull; Thana Road
                      </div>
                      <div className="text-base font-serif font-bold text-[#123B2A]">
                        The Shasti&apos;s Dormitory
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-[#C89A3D]">₹500</div>
                      <div className="text-[10px] text-[#4F5E56] uppercase tracking-wider font-semibold">per night</div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#123B2A]/10 flex items-center justify-between text-[11px] text-[#123B2A]">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C89A3D]" />
                      <span>24/7 Security On-Site</span>
                    </div>
                    <span className="font-semibold text-[#0F6030]">&bull; Check-in Anytime</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
