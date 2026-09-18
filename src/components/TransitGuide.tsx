import React, { useState } from 'react';
import { ShieldCheck, MapPin, ArrowUpRight, Bus, Fuel, IndianRupee, Sparkles } from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';

interface RouteInfo {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  departure: string;
  duration: string;
  summary: string;
  practicalTips: string[];
}

export const TransitGuide: React.FC = () => {
  const routes: RouteInfo[] = [
    {
      id: 'guwahati',
      title: 'Guwahati &rarr; The Shasti\'s',
      subtitle: 'Primary arrival corridor from airport & rail',
      badge: 'Arrival Route',
      departure: 'Paltan Bazar or Guwahati Airport',
      duration: 'Approx. 2.5 – 3.5 Hours',
      summary: 'Shared sumos, wingers, and shared cabs from Guwahati drop passengers directly at the main Police Bazar circle in Shillong. From the drop-off point, The Shasti\'s on Thana Road is just a 2–3 minute gentle walk.',
      practicalTips: [
        'Sumos run continuously throughout the day until evening.',
        'Drop off right at Police Bazar circle near Sadar Police Station.',
        'No expensive connecting inner-city taxi needed—just walk down Thana Road.',
      ],
    },
    {
      id: 'cherrapunji',
      title: 'Police Bazar &rarr; Cherrapunji (Sohra)',
      subtitle: 'Waterfalls, Nohkalikai, and Arwah caves',
      badge: 'Day Trip Essential',
      departure: 'Police Bazar Central Sumo Stand',
      duration: 'Approx. 1.5 – 2 Hours each way',
      summary: 'Police Bazar is the central departure hub for Cherrapunji. Shared sumos start early morning. Staying at The Shasti\'s means you can wake up, take a hot shower, and reach the sumo stand in 3 minutes without getting stuck in morning traffic.',
      practicalTips: [
        'Best to reach the sumo stand between 7:00 AM and 8:30 AM.',
        'Full day trip returning to Police Bazar by evening 6:00 PM.',
        'Keep a light windbreaker or raincoat handy year-round.',
      ],
    },
    {
      id: 'dawki',
      title: 'Police Bazar &rarr; Dawki &amp; Mawlynnong',
      subtitle: 'Crystal river boating & living root bridges',
      badge: 'Scenic Expedition',
      departure: 'Police Bazar Taxi Stands',
      duration: 'Approx. 2.5 – 3 Hours each way',
      summary: 'Explore the crystal-clear waters of the Umngot River in Dawki and the famous Single Decker Living Root Bridges in Mawlynnong. Private and shared cabs are readily arranged right from Police Bazar.',
      practicalTips: [
        'Combine Dawki and Mawlynnong into a full-day circular tour.',
        'Depart early (6:30 AM–7:30 AM) to beat border highway traffic.',
        'Return to Police Bazar for hot street momos and dinner.',
      ],
    },
    {
      id: 'anytime',
      title: 'Late Night / Early Morning Arrival',
      subtitle: '24/7 Check-in flexibility with zero stress',
      badge: 'Guaranteed Entry',
      departure: 'Arriving anytime of day or night',
      duration: 'Immediate check-in support',
      summary: 'Mountain roads can cause delays due to fog or rain. At The Shasti\'s, our front desk is on-site 24/7. Located right near Sadar Police Station, your entry is secure and welcoming at 2:00 PM or 2:00 AM.',
      practicalTips: [
        'Check-in is genuinely Anytime with on-site staff.',
        'Sadar Police Station is the primary landmark known to every local driver.',
        'Inform us on WhatsApp if arriving past midnight for priority gate opening.',
      ],
    },
  ];

  const [activeRoute, setActiveRoute] = useState<RouteInfo>(routes[0]);

  return (
    <section className="py-20 sm:py-28 bg-[#ECE7DA]/70 border-t border-[#123B2A]/15 relative overflow-hidden" aria-label="Meghalaya Transit Guide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Transit Wisdom &bull; Strategic Location
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Getting Here &amp; Exploring <br className="hidden sm:inline" />
            <span className="italic font-light">From Police Bazar</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 max-w-xl mx-auto font-normal leading-relaxed">
            Because The Shasti&apos;s is on Thana Road in central Police Bazar, you are stationed directly at the transit heart of Shillong. Tap a route for verified travel guidance.
          </p>
        </div>

        {/* Route Selector Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {routes.map((route) => {
            const isSelected = activeRoute.id === route.id;
            return (
              <button
                key={route.id}
                onClick={() => setActiveRoute(route)}
                type="button"
                className={`p-4 rounded-xl text-left transition-all duration-200 border focus:outline-none ${
                  isSelected
                    ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-md -translate-y-1'
                    : 'bg-[#F7F4EC] text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                }`}
              >
                <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded inline-block mb-2 ${
                  isSelected ? 'bg-[#C89A3D] text-[#071912]' : 'bg-[#123B2A]/10 text-[#123B2A]'
                }`}>
                  {route.badge}
                </span>
                <div className="font-serif font-bold text-sm sm:text-base line-clamp-1" dangerouslySetInnerHTML={{ __html: route.title }} />
                <div className={`text-[11px] mt-1 line-clamp-1 ${isSelected ? 'text-[#F7F4EC]/75' : 'text-[#4F5E56]'}`}>
                  {route.departure}
                </div>
              </button>
            );
          })}
        </div>

        {/* Route Details Card */}
        <div className="bg-[#F7F4EC] rounded-2xl p-6 sm:p-10 border border-[#123B2A]/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C89A3D] bg-[#0A241A] px-3 py-1 rounded">
                Duration: {activeRoute.duration}
              </span>
              <span className="text-xs text-[#4F5E56] font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#123B2A]" />
                {activeRoute.departure}
              </span>
            </div>

            <h3
              className="font-serif text-2xl sm:text-3xl font-bold text-[#0A241A]"
              dangerouslySetInnerHTML={{ __html: activeRoute.title }}
            />

            <p className="text-sm sm:text-base text-[#4F5E56] font-normal leading-relaxed">
              {activeRoute.summary}
            </p>

            {/* Practical Bullet Points */}
            <div className="pt-3 space-y-2">
              <div className="text-xs uppercase tracking-wider font-bold text-[#123B2A]">
                Traveler Tips for This Route:
              </div>
              {activeRoute.practicalTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#1C2923]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D] mt-1.5 shrink-0" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0A241A] rounded-xl p-6 text-[#F7F4EC] text-center border border-[#C89A3D]/30 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-[#C89A3D] mx-auto mb-2" />
            <div className="font-serif text-lg font-bold">Strategic Base Advantage</div>
            <p className="text-xs text-[#F7F4EC]/75 font-light mt-1 mb-5">
              Stay in the center at ₹500/night and save ₹500+ every day on local connecting taxis.
            </p>

            <a
              href={generateQuickWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-lg bg-[#C89A3D] text-[#071912] text-xs font-bold uppercase tracking-wider hover:bg-[#E0B45C] transition-colors"
            >
              <span>Ask Host for Route Help</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* The Thana Road Transit Math (High-Impact Value Widget) */}
        <div className="mt-8 bg-[#0A241A] rounded-2xl p-6 sm:p-8 border border-[#C89A3D]/30 shadow-xl text-[#F7F4EC]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#F7F4EC]/15">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-[#C89A3D] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Thana Road Transit Math</span>
              </div>
              <h4 className="font-serif text-xl sm:text-2xl font-bold">
                Why Staying in Police Bazar Saves You ₹600–₹1,000 Every Day
              </h4>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-mono font-bold">
              ₹0 Local Cab Surcharge
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-xs">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#123B2A] flex items-center justify-center text-[#C89A3D] shrink-0">
                <Bus className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-sm text-[#F7F4EC]">Guwahati Sumo Stand</div>
                <div className="text-[#C89A3D] font-mono mt-0.5">2-Minute Gentle Walk</div>
                <div className="text-[#F7F4EC]/70 mt-1">Shared sumos drop right in PB circle. Zero inner-city taxi required.</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#123B2A] flex items-center justify-center text-[#C89A3D] shrink-0">
                <Fuel className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-sm text-[#F7F4EC]">Cherrapunji Morning Sumos</div>
                <div className="text-[#C89A3D] font-mono mt-0.5">3-Minute Walk from Bed</div>
                <div className="text-[#F7F4EC]/70 mt-1">Sumos leave at 7:00 AM. Wake up, take a hot shower, and hop in without morning traffic.</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#123B2A] flex items-center justify-center text-[#C89A3D] shrink-0">
                <IndianRupee className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-sm text-[#F7F4EC]">Pure Mountain Economy</div>
                <div className="text-[#C89A3D] font-mono mt-0.5">₹500 Stay + ₹0 Commute</div>
                <div className="text-[#F7F4EC]/70 mt-1">Hostels outside PB charge ₹400–₹500 taxi one-way just to reach market. Stay here and pocket the savings.</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
