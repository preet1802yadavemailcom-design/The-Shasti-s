import React from 'react';
import { Clock, Flame, Moon, Sparkles, MessageSquare, ArrowUpRight, HeartHandshake } from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';

export const HostSanctuary: React.FC = () => {
  const commitments = [
    {
      icon: Clock,
      title: '24/7 Open Door Guarantee',
      desc: 'Delayed mountain sumo or highway fog? We never lock our guests out. Our on-site staff is awake to welcome you at 2:00 AM or 2:00 PM.',
      badge: 'Zero Lockout',
    },
    {
      icon: Flame,
      title: '42°C Steaming Hot Showers',
      desc: 'Tested every morning before sunrise. Reliable high-capacity mountain geysers ensure a hot, reviving shower in Shillong chill.',
      badge: 'Tested Daily',
    },
    {
      icon: Moon,
      title: '100% Pod Solitude & Quiet Zone',
      desc: 'Heavy blackout privacy curtains on every bed paired with a strict 10:00 PM quiet hours policy for deep mountain sleep.',
      badge: 'Rest Guaranteed',
    },
    {
      icon: HeartHandshake,
      title: 'Insider Transit Concierge',
      desc: 'Ask our local host which morning sumo leaves first or where to find honest shared cabs to Dawki. We reply on WhatsApp in <15 minutes.',
      badge: 'Local Guidance',
    },
  ];

  return (
    <section id="host-commitments" className="py-20 sm:py-28 bg-[#071912] text-[#F7F4EC] relative overflow-hidden" aria-label="Host Commitments and Hospitality">
      {/* Background Subtle Mountain Accent */}
      <div className="absolute inset-0 film-grain opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#123B2A]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Mountain Care &bull; Thana Road
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Real Mountain Hosts. <br className="hidden sm:inline" />
            <span className="italic font-light">Unbroken Quiet. Zero Friction.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F4EC]/80 mt-4 font-light leading-relaxed max-w-xl mx-auto">
            The Shasti&apos;s is run with genuine mountain hospitality right beside Sadar Police Station. Here are our four operational guarantees to every guest.
          </p>
        </div>

        {/* 4 Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {commitments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#0A241A] rounded-2xl p-6 border border-[#C89A3D]/30 shadow-xl flex flex-col justify-between hover:border-[#C89A3D] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#123B2A] text-[#C89A3D] flex items-center justify-center border border-[#C89A3D]/30">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-[#C89A3D]/20 text-[#C89A3D] border border-[#C89A3D]/40">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#F7F4EC] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#F7F4EC]/75 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Host Banner with Direct WhatsApp Link */}
        <div className="bg-[#123B2A] rounded-2xl p-6 sm:p-10 border border-[#C89A3D]/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#071912] border-2 border-[#C89A3D] flex items-center justify-center text-[#C89A3D] shrink-0 shadow-md">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="font-serif text-xl sm:text-2xl font-bold text-[#F7F4EC]">
                Arriving Late or Need Route Guidance?
              </div>
              <p className="text-xs text-[#F7F4EC]/80 font-light mt-0.5 max-w-lg">
                Let us know your estimated arrival time or ask us about the morning sumo timings. We are here to help your journey go seamlessly.
              </p>
            </div>
          </div>

          <a
            href={generateQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#C89A3D] text-[#071912] text-xs font-bold uppercase tracking-wider hover:bg-[#E0B45C] transition-all shadow-lg active:scale-95 shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#071912]" />
            <span>Chat Directly with Host</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#071912]" />
          </a>
        </div>

      </div>
    </section>
  );
};
