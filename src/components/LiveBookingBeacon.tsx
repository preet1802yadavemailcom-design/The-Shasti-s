import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

interface ToastNotice {
  id: string;
  icon: string;
  headline: string;
  detail: string;
  timeAgo: string;
}

export const LiveBookingBeacon: React.FC = () => {
  const notices: ToastNotice[] = [
    {
      id: 'n1',
      icon: '🎒',
      headline: 'Solo Explorer from Guwahati',
      detail: 'Reserved a Lower Bunk Pod',
      timeAgo: '9 mins ago',
    },
    {
      id: 'n2',
      icon: '🥾',
      headline: 'Cherrapunji Trekking Duo',
      detail: 'Booked 2 Adjacent Bunks for the Weekend',
      timeAgo: '21 mins ago',
    },
    {
      id: 'n3',
      icon: '💻',
      headline: 'Remote Professional',
      detail: 'Checked in for 3-Night Stay on Thana Road',
      timeAgo: '37 mins ago',
    },
    {
      id: 'n4',
      icon: '🌲',
      headline: 'Explorer from Kolkata',
      detail: 'Selected Pod 04 Upper Sanctuary',
      timeAgo: '48 mins ago',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Initial delay before showing first notice
    const initialTimer = setTimeout(() => {
      if (!isDismissed) setIsVisible(true);
    }, 4000);

    // Rotate notice every 16 seconds
    const interval = setInterval(() => {
      if (!isDismissed) {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % notices.length);
          setIsVisible(true);
        }, 600);
      }
    }, 16000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isDismissed, notices.length]);

  if (isDismissed || !isVisible) return null;

  const current = notices[currentIndex];

  return (
    <aside
      aria-label="Recent booking updates"
      className="fixed bottom-20 left-3 sm:bottom-6 sm:left-6 z-40 max-w-[calc(100vw-24px)] sm:max-w-sm pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="p-3.5 rounded-2xl bg-[#0A241A]/95 text-[#F7F4EC] backdrop-blur-md border border-[#C89A3D]/40 shadow-2xl flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#123B2A] border border-[#C89A3D]/30 flex items-center justify-center text-lg shrink-0 shadow-inner">
          {current.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#C89A3D] flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Recent Activity</span>
            </span>
            <span className="text-[10px] text-[#F7F4EC]/60 font-mono">
              {current.timeAgo}
            </span>
          </div>

          <div className="text-xs font-serif font-bold text-[#F7F4EC] truncate mt-0.5">
            {current.headline}
          </div>

          <div className="text-[11px] text-[#F7F4EC]/75 font-light leading-tight mt-0.5">
            {current.detail} &bull; <span className="text-[#C89A3D] font-mono">₹500/night</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="text-[#F7F4EC]/40 hover:text-[#F7F4EC] p-1 transition-colors shrink-0"
          aria-label="Dismiss booking activity popup"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
