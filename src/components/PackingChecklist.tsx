import React, { useState } from 'react';
import { CheckSquare, Square, Copy, Check, Sparkles } from 'lucide-react';

interface ChecklistItem {
  id: string;
  category: 'Weather' | 'Dormitory' | 'Tech & Trail' | 'Essentials';
  label: string;
  reason: string;
}

export const PackingChecklist: React.FC = () => {
  const defaultItems: ChecklistItem[] = [
    {
      id: 'rain-jacket',
      category: 'Weather',
      label: 'Light Windbreaker or Rain Jacket',
      reason: 'Shillong mountain breeze is cool in the evening, and clouds roll in quickly.',
    },
    {
      id: 'shower-slippers',
      category: 'Dormitory',
      label: 'Personal Flip-Flops / Slippers',
      reason: 'Ideal for walking from your bunk pod to our steaming hot shower room.',
    },
    {
      id: 'quick-dry-towel',
      category: 'Dormitory',
      label: 'Microfiber Quick-Dry Towel',
      reason: 'Lightweight, fast drying in mountain humidity, and easy to pack in your rucksack.',
    },
    {
      id: 'powerbank',
      category: 'Tech & Trail',
      label: 'Powerbank & Long Charging Cable',
      reason: 'Keep your phone charged during day trips to Cherrapunji and Dawki waterfalls.',
    },
    {
      id: 'offline-maps',
      category: 'Tech & Trail',
      label: 'Offline Maps Downloaded',
      reason: 'Meghalaya valleys can have patchy signal along remote root bridge trails.',
    },
    {
      id: 'cash-sumos',
      category: 'Essentials',
      label: 'Small Cash for Shared Sumos',
      reason: 'Shared sumos from PB to Cherrapunji (~₹150–200) and Dawki often prefer cash.',
    },
    {
      id: 'earplugs',
      category: 'Dormitory',
      label: 'Earphones / Earplugs',
      reason: 'Enjoy personal music or podcasts in your curtained bunk pod without disturbing fellow guests.',
    },
    {
      id: 'trekking-shoes',
      category: 'Weather',
      label: 'Sturdy Walking Shoes with Grip',
      reason: 'Police Bazar hilly alleys and Meghalaya mossy root bridge stone steps require solid traction.',
    },
  ];

  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set(['shower-slippers', 'offline-maps']));
  const [isCopied, setIsCopied] = useState(false);

  const toggleItem = (id: string) => {
    const next = new Set(checkedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setCheckedIds(next);
  };

  const progressPercentage = Math.round((checkedIds.size / defaultItems.length) * 100);

  const handleCopyChecklist = () => {
    const text = [
      "🏔️ My Shillong & The Shasti's Dormitory Packing Checklist:",
      "",
      ...defaultItems.map(item => `${checkedIds.has(item.id) ? '[x]' : '[ ]'} ${item.label} (${item.reason})`),
      "",
      "Base Camp: The Shasti's Dormitory, Police Bazar, Shillong (₹500/night)",
    ].join('\n');

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="packing-guide" className="py-20 sm:py-28 bg-[#ECE7DA]/70 border-t border-[#123B2A]/15 relative" aria-label="Shillong Mountain Packing Guide">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Traveler Utility &bull; Mountain Readiness
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Shillong &amp; Dormitory <br className="hidden sm:inline" />
            <span className="italic font-light">Packing Checklist</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 max-w-xl mx-auto font-normal leading-relaxed">
            Curated especially for backpackers, trekkers, and budget explorers staying in Police Bazar. Check off items as you pack your rucksack.
          </p>
        </div>

        {/* Packing Progress Meter & Action Card */}
        <div className="bg-[#0A241A] text-[#F7F4EC] rounded-2xl p-6 sm:p-8 mb-8 border border-[#C89A3D]/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-2/3">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="flex items-center gap-1.5 text-[#C89A3D] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Rucksack Readiness Meter</span>
              </span>
              <span className="text-[#F7F4EC] font-bold">{checkedIds.size} of {defaultItems.length} Packed ({progressPercentage}%)</span>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full h-3 bg-[#123B2A] rounded-full overflow-hidden border border-[#F7F4EC]/15">
              <div
                className="h-full bg-gradient-to-r from-[#C89A3D] to-[#25D366] rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="text-[11px] text-[#F7F4EC]/65 font-light mt-2">
              {progressPercentage === 100
                ? '🎉 You are 100% prepared for Shillong mountain weather and dormitory comfort!'
                : 'Check off items as you place them into your backpack.'}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyChecklist}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C89A3D] text-[#071912] text-xs font-bold uppercase tracking-wider hover:bg-[#E0B45C] transition-all shadow-md active:scale-95 shrink-0"
          >
            {isCopied ? <Check className="w-4 h-4 text-[#071912]" /> : <Copy className="w-4 h-4 text-[#071912]" />}
            <span>{isCopied ? 'Checklist Copied!' : 'Copy My Checklist'}</span>
          </button>
        </div>

        {/* Interactive Checkbox Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {defaultItems.map((item) => {
            const isChecked = checkedIds.has(item.id);

            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-4 rounded-xl transition-all duration-200 border cursor-pointer select-none flex items-start gap-3.5 ${
                  isChecked
                    ? 'bg-[#123B2A]/10 border-[#123B2A]/30 shadow-xs'
                    : 'bg-white border-[#123B2A]/15 hover:border-[#123B2A]/30'
                }`}
                role="checkbox"
                aria-checked={isChecked}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    toggleItem(item.id);
                  }
                }}
              >
                <div className="mt-0.5 shrink-0">
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-[#0F6030]" />
                  ) : (
                    <Square className="w-5 h-5 text-[#123B2A]/40 hover:text-[#123B2A]" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-[#123B2A]/8 text-[#123B2A]">
                      {item.category}
                    </span>
                  </div>
                  <div className={`text-sm font-serif font-bold ${isChecked ? 'text-[#0F6030] line-through opacity-80' : 'text-[#0A241A]'}`}>
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#4F5E56] font-light leading-relaxed mt-0.5">
                    {item.reason}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking Connection */}
        <div className="mt-8 text-center text-xs text-[#4F5E56]">
          Pack light, sleep in private curtained comfort, and explore Shillong from ₹500/night. &bull;{' '}
          <a href="#booking" className="font-bold text-[#123B2A] hover:text-[#C89A3D] underline underline-offset-4">
            Reserve your bunk on WhatsApp &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
