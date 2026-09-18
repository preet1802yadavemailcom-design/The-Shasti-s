import React, { useState } from 'react';
import { ChevronDown, MessageSquare, Search, Sparkles, HelpCircle, ArrowUpRight } from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';

interface FaqItem {
  id: string;
  category: 'Check-in' | 'Privacy' | 'Safety' | 'Amenities' | 'Transit';
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string>('check-in-anytime');

  const faqs: FaqItem[] = [
    {
      id: 'check-in-anytime',
      category: 'Check-in',
      question: 'Is check-in really anytime, even if my sumo reaches at 2:00 AM?',
      answer: 'Yes, absolutely. We have on-site staff available 24/7. Mountain journeys from Guwahati or Dawki often face fog or traffic delays, so you can arrive at 2:00 PM or 2:00 AM without any stress. We just recommend messaging us on WhatsApp with your approximate arrival time.',
    },
    {
      id: 'privacy-curtains',
      category: 'Privacy',
      question: 'Are there full privacy curtains on every single bed?',
      answer: 'Yes. Every bunk bed (both Upper and Lower levels) is equipped with a heavy-duty, floor-to-ceiling blackout privacy curtain. Once drawn closed, room lights and movement outside are completely blocked, giving you your own personal cocoon.',
    },
    {
      id: 'solo-women',
      category: 'Safety',
      question: 'Is The Shasti\'s safe and comfortable for solo female travellers?',
      answer: 'Yes, very safe. In addition to full blackout curtains that ensure 100% visual privacy inside your bed, our dormitory is located directly adjacent to Sadar Police Station on Thana Road. The area is well-lit, centrally guarded, and monitored 24/7.',
    },
    {
      id: 'hot-water',
      category: 'Amenities',
      question: 'Do you provide hot water showers in the cold Shillong mornings?',
      answer: 'Yes, steaming hot showers are essential in Shillong! We maintain dedicated geysers that provide continuous 42°C hot water so you can comfortably freshen up before an early morning trek to Cherrapunji.',
    },
    {
      id: 'pricing-payment',
      category: 'Check-in',
      question: 'Are there any hidden fees or surge charges above the ₹500 rate?',
      answer: 'None whatsoever. The rate is a transparent flat ₹500 per person per night. There are no platform service fees, no linen surcharges, and no surprise peak-season multiplier. You pay directly upon arrival at the desk.',
    },
    {
      id: 'guwahati-drop',
      category: 'Transit',
      question: 'How far is the drop-off point for sumos and cabs arriving from Guwahati?',
      answer: 'Shared sumos, wingers, and shared tourist cabs from Guwahati drop passengers right at the main Police Bazar circle. From that circle, The Shasti\'s on Thana Road is just a 2-minute gentle walk. You don\'t need to pay for an expensive connecting inner-city taxi.',
    },
    {
      id: 'luggage-storage',
      category: 'Safety',
      question: 'Can I securely store my rucksack and travel gear?',
      answer: 'Yes. Each bunk pod features dedicated under-bed storage space designed to accommodate large trekking backpacks. The front desk also provides safe day-holding if you arrive early in the morning before your bunk is ready.',
    },
    {
      id: 'wifi-speed',
      category: 'Amenities',
      question: 'Is the Wi-Fi reliable enough for remote work and video calls?',
      answer: 'Yes. We provide high-speed optical fiber Wi-Fi (approx. 95 Mbps with low latency) throughout the dormitory wing, suitable for Zoom calls, uploading photos, and checking trail maps.',
    },
  ];

  const categories = ['All', 'Check-in', 'Privacy', 'Safety', 'Amenities', 'Transit'];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#F7F4EC] border-t border-[#123B2A]/10 relative" aria-label="Frequently Asked Questions">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Honest Clarifications
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Frequently Asked <br className="hidden sm:inline" />
            <span className="italic font-light">Questions</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 max-w-xl mx-auto font-normal leading-relaxed">
            Everything you need to know about staying at The Shasti&apos;s Dormitory at ₹500/night in central Police Bazar.
          </p>

          {/* Search Filter Box */}
          <div className="relative max-w-md mx-auto mt-8">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4F5E56]">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search curtains, check-in time, hot water, transit..."
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm rounded-full bg-white border border-[#123B2A]/20 text-[#1C2923] placeholder:text-[#4F5E56]/60 focus:border-[#123B2A] focus:outline-none shadow-xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all ${
                  activeCategory === cat
                    ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-xs'
                    : 'bg-white text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                }`}
                role="tab"
                aria-selected={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#ECE7DA] border-[#123B2A]/30 shadow-md'
                    : 'bg-white border-[#123B2A]/15 hover:border-[#123B2A]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#123B2A]/10 text-[#123B2A] flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-mono font-bold">
                      ?
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#C89A3D] block mb-1">
                        {faq.category}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#0A241A] leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div className={`p-1.5 rounded-full bg-[#123B2A]/8 text-[#123B2A] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#123B2A] text-[#F7F4EC]' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#4F5E56] font-normal leading-relaxed pl-12 sm:pl-14 border-t border-[#123B2A]/10 pt-4 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 bg-white rounded-2xl border border-[#123B2A]/15 p-6">
              <HelpCircle className="w-8 h-8 text-[#C89A3D] mx-auto mb-2" />
              <div className="font-serif text-base font-bold text-[#0A241A]">No matching questions found</div>
              <p className="text-xs text-[#4F5E56] mt-1">Have a unique inquiry? Ask our host directly on WhatsApp.</p>
            </div>
          )}
        </div>

        {/* Still Have a Question? Interactive Box */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0A241A] text-[#F7F4EC] border border-[#C89A3D]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-[#C89A3D] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct Host Consultation</span>
            </div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold">
              Have a specific question about your trip?
            </h4>
            <p className="text-xs text-[#F7F4EC]/75 mt-1 max-w-md">
              Message our on-site team directly on WhatsApp for live room availability, early arrival coordination, or local transport guidance.
            </p>
          </div>

          <a
            href={generateQuickWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-3.5 px-6 rounded-xl bg-[#C89A3D] text-[#071912] text-xs font-bold uppercase tracking-wider hover:bg-[#E0B45C] transition-all duration-200 shadow-lg shrink-0 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-[#071912]" />
            <span>Ask Host on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#071912]" />
          </a>
        </div>

      </div>
    </section>
  );
};
