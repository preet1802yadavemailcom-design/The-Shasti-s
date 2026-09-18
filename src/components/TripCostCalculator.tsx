import React, { useState } from 'react';
import { Sparkles, Check, ArrowUpRight, Mountain, Car, Coffee, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const TripCostCalculator: React.FC = () => {
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(1);
  const [includeCherrapunji, setIncludeCherrapunji] = useState<boolean>(true);
  const [includeDawki, setIncludeDawki] = useState<boolean>(true);
  const [includeFood, setIncludeFood] = useState<boolean>(true);

  // Calculations
  const dormCostPerPerson = nights * BUSINESS_INFO.pricePerNight;
  const hotelCostPerPerson = nights * 2200; // Average PB hotel rate

  const sohraSumoCost = includeCherrapunji ? 200 : 0;
  const dawkiCabCost = includeDawki ? 300 : 0;
  const foodCost = includeFood ? nights * 200 : 0; // ₹200/day for local momos, thukpa, tea

  const totalPerPersonWithShasti = dormCostPerPerson + sohraSumoCost + dawkiCabCost + foodCost;
  const totalGroupWithShasti = totalPerPersonWithShasti * guests;

  const totalPerPersonWithHotel = hotelCostPerPerson + sohraSumoCost + dawkiCabCost + foodCost;
  const totalGroupWithHotel = totalPerPersonWithHotel * guests;

  const totalSavings = totalGroupWithHotel - totalGroupWithShasti;

  const buildWhatsAppMessage = () => {
    const lines = [
      "Hello The Shasti's Dormitory 👋",
      "",
      "I used your Shillong Trip Budget Calculator:",
      `- Duration: ${nights} ${nights === 1 ? 'Night' : 'Nights'}`,
      `- Travelers: ${guests} ${guests === 1 ? 'Person' : 'People'}`,
      `- Planned Trips: ${[
        includeCherrapunji ? 'Cherrapunji' : '',
        includeDawki ? 'Dawki/Root Bridges' : '',
      ].filter(Boolean).join(', ') || 'Local Shillong Exploration'}`,
      `- Estimated Dorm Stay: ₹${nights * guests * BUSINESS_INFO.pricePerNight}`,
      "",
      "Please confirm bunk availability for our dates!",
    ];
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(buildWhatsAppMessage())}`;

  return (
    <section id="budget-calculator" className="py-20 sm:py-28 bg-[#F7F4EC] border-t border-[#123B2A]/10 relative" aria-label="Shillong Trip Budget Calculator">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Interactive Trip Economics
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Shillong &amp; Meghalaya <br className="hidden sm:inline" />
            <span className="italic font-light">Trip Budget Estimator</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 max-w-xl mx-auto font-normal leading-relaxed">
            Configure your stay duration and day-trips. See exactly how much you spend and how much you save by staying in central Police Bazar.
          </p>
        </div>

        {/* 2-Column Responsive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Controls (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#123B2A]/15 shadow-xl space-y-6">
            
            {/* Nights Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider font-bold text-[#1C2923]">
                  Length of Stay in Shillong
                </label>
                <span className="text-xs font-mono font-bold text-[#C89A3D]">
                  {nights} {nights === 1 ? 'Night' : 'Nights'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNights(n)}
                    className={`py-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      nights === n
                        ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-sm ring-2 ring-[#C89A3D]'
                        : 'bg-[#F7F4EC] text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                    }`}
                  >
                    {n} {n === 1 ? 'Night' : 'Nights'}
                  </button>
                ))}
              </div>
            </div>

            {/* Travelers Count */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider font-bold text-[#1C2923]">
                  Number of Explorers
                </label>
                <span className="text-xs font-mono font-bold text-[#C89A3D]">
                  {guests} {guests === 1 ? 'Person' : 'People'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGuests(g)}
                    className={`py-3 rounded-xl font-mono text-xs font-bold border transition-all ${
                      guests === g
                        ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-sm ring-2 ring-[#C89A3D]'
                        : 'bg-[#F7F4EC] text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                    }`}
                  >
                    {g} {g === 1 ? 'Solo' : g === 2 ? 'Duo' : 'Group'}
                  </button>
                ))}
              </div>
            </div>

            {/* Day Trips & Local Lifestyle Add-ons */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-[#1C2923] mb-3">
                Include Day Trips &amp; Mountain Expenses
              </label>

              <div className="space-y-2.5">
                {/* Cherrapunji Toggle */}
                <div
                  onClick={() => setIncludeCherrapunji(!includeCherrapunji)}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    includeCherrapunji
                      ? 'bg-[#123B2A]/8 border-[#123B2A]/30'
                      : 'bg-[#F7F4EC] border-[#123B2A]/15 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Mountain className={`w-4 h-4 ${includeCherrapunji ? 'text-[#0F6030]' : 'text-[#4F5E56]'}`} />
                    <div>
                      <div className="text-xs font-bold text-[#0A241A]">Cherrapunji (Sohra) Day Trip</div>
                      <div className="text-[11px] text-[#4F5E56]">Morning shared sumo from Police Bazar circle (~₹200/seat)</div>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeCherrapunji ? 'bg-[#0F6030] text-white border-[#0F6030]' : 'border-[#123B2A]/30'
                  }`}>
                    {includeCherrapunji && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>

                {/* Dawki Toggle */}
                <div
                  onClick={() => setIncludeDawki(!includeDawki)}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    includeDawki
                      ? 'bg-[#123B2A]/8 border-[#123B2A]/30'
                      : 'bg-[#F7F4EC] border-[#123B2A]/15 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Car className={`w-4 h-4 ${includeDawki ? 'text-[#0F6030]' : 'text-[#4F5E56]'}`} />
                    <div>
                      <div className="text-xs font-bold text-[#0A241A]">Dawki &amp; Living Root Bridges</div>
                      <div className="text-[11px] text-[#4F5E56]">Shared cab / transport from Police Bazar (~₹300/seat)</div>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeDawki ? 'bg-[#0F6030] text-white border-[#0F6030]' : 'border-[#123B2A]/30'
                  }`}>
                    {includeDawki && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>

                {/* Local Momos & Tea Toggle */}
                <div
                  onClick={() => setIncludeFood(!includeFood)}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    includeFood
                      ? 'bg-[#123B2A]/8 border-[#123B2A]/30'
                      : 'bg-[#F7F4EC] border-[#123B2A]/15 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Coffee className={`w-4 h-4 ${includeFood ? 'text-[#0F6030]' : 'text-[#4F5E56]'}`} />
                    <div>
                      <div className="text-xs font-bold text-[#0A241A]">Local Street Food, Momos &amp; Chai</div>
                      <div className="text-[11px] text-[#4F5E56]">Authentic Police Bazar evening eateries (~₹200/day)</div>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    includeFood ? 'bg-[#0F6030] text-white border-[#0F6030]' : 'border-[#123B2A]/30'
                  }`}>
                    {includeFood && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Total Budget Breakdown & Comparison (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Main Total Card with The Shasti's */}
            <div className="bg-[#0A241A] text-[#F7F4EC] rounded-2xl p-6 sm:p-8 border border-[#C89A3D]/40 shadow-2xl relative overflow-hidden">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-[#C89A3D] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Total Estimated Trip Outlay</span>
              </div>

              <div className="flex items-baseline justify-between mt-2 mb-4">
                <div>
                  <div className="text-[11px] text-[#F7F4EC]/70">Complete Trip Cost</div>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#C89A3D]">
                    ₹{totalGroupWithShasti.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-[#25D366] font-bold">Stay + Travel + Food</div>
                  <div className="text-xs text-[#F7F4EC]/75 font-mono">₹{totalPerPersonWithShasti.toLocaleString('en-IN')} / person</div>
                </div>
              </div>

              {/* Breakdown Details */}
              <div className="py-3 border-y border-[#F7F4EC]/15 space-y-2 text-xs text-[#F7F4EC]/85">
                <div className="flex justify-between">
                  <span>Dorm Bed at The Shasti&apos;s ({nights} nights &times; {guests})</span>
                  <span className="font-mono font-bold text-[#C89A3D]">₹{(dormCostPerPerson * guests).toLocaleString('en-IN')}</span>
                </div>
                {includeCherrapunji && (
                  <div className="flex justify-between">
                    <span>Cherrapunji Sumo ({guests} pax)</span>
                    <span className="font-mono">₹{(sohraSumoCost * guests).toLocaleString('en-IN')}</span>
                  </div>
                )}
                {includeDawki && (
                  <div className="flex justify-between">
                    <span>Dawki &amp; Root Bridges ({guests} pax)</span>
                    <span className="font-mono">₹{(dawkiCabCost * guests).toLocaleString('en-IN')}</span>
                  </div>
                )}
                {includeFood && (
                  <div className="flex justify-between">
                    <span>Food &amp; Hot Chai ({nights} days)</span>
                    <span className="font-mono">₹{(foodCost * guests).toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Booking with Calculated Trip */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#C89A3D] text-[#071912] text-xs font-bold uppercase tracking-wider hover:bg-[#E0B45C] transition-colors shadow-lg active:scale-95"
              >
                <span>Reserve Bunks with This Plan</span>
                <ArrowUpRight className="w-4 h-4 text-[#071912]" />
              </a>
            </div>

            {/* Savings Callout Card */}
            <div className="bg-[#ECE7DA] rounded-2xl p-5 sm:p-6 border border-[#123B2A]/15 text-[#1C2923] shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#0F6030]">
                  Pocket Economy Compared to Standard Hotel
                </span>
                <ShieldCheck className="w-4 h-4 text-[#0F6030]" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#4F5E56]">Same Trip at Typical Hotel</div>
                  <div className="text-sm line-through text-[#4F5E56]/70 font-mono">
                    ₹{totalGroupWithHotel.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-[#0F6030]">You Pocket &amp; Save:</div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-[#0F6030]">
                    ₹{totalSavings.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-[11px] text-[#4F5E56] font-light leading-snug">
                Spend your savings on local Khasi handicrafts, living root bridge guides, and hot momos rather than empty hotel markups.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
