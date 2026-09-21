import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Compass, 
  X, 
  Volume2, 
  MessageSquare, 
  BedDouble, 
  Calculator, 
  CheckSquare, 
  MapPin, 
  ShieldCheck, 
  HelpCircle, 
  Sparkles,
  Layers,
  Camera,
  Lock
} from 'lucide-react';
import { generateQuickWhatsAppUrl } from '../data/businessData';

interface ShortcutAction {
  key: string;
  label: string;
  description: string;
  icon: React.ElementType;
  action: () => void;
  badge?: string;
}

export const KeyboardShortcutsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = useCallback((elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  }, []);

  const toggleSoundscape = useCallback(() => {
    window.dispatchEvent(new CustomEvent('toggle-soundscape'));
    setIsOpen(false);
  }, []);

  const openWhatsApp = useCallback(() => {
    window.open(generateQuickWhatsAppUrl(), '_blank');
    setIsOpen(false);
  }, []);

  const shortcuts: ShortcutAction[] = useMemo(() => [
    {
      key: 'C',
      label: 'Privacy Curtain & Lamp',
      description: 'Slide blackout curtain & toggle bedside brass lamp',
      icon: BedDouble,
      action: () => scrollTo('curtain-simulator'),
      badge: 'Interactive',
    },
    {
      key: 'B',
      label: '2D Architectural Floorplan',
      description: 'Inspect Pods 01–10 blueprint & luggage corridor',
      icon: Layers,
      action: () => scrollTo('bunk-floorplan'),
      badge: 'Schematic',
    },
    {
      key: 'T',
      label: 'Trip Budget Calculator',
      description: 'Calculate Meghalaya expenses & hotel savings',
      icon: Calculator,
      action: () => scrollTo('budget-calculator'),
      badge: 'Savings Math',
    },
    {
      key: 'S',
      label: 'Pine Rain Soundscape',
      description: 'Toggle procedural Web Audio mountain rain ambiance',
      icon: Volume2,
      action: toggleSoundscape,
      badge: 'Audio Synth',
    },
    {
      key: 'P',
      label: 'Rucksack Packing Checklist',
      description: 'Shillong mountain gear readiness meter',
      icon: CheckSquare,
      action: () => scrollTo('packing-checklist'),
      badge: 'Checklist',
    },
    {
      key: 'G',
      label: 'Photo Magazine Gallery',
      description: 'Dormitory interior, pods, and Shillong sights',
      icon: Camera,
      action: () => scrollTo('gallery'),
      badge: 'Photos',
    },
    {
      key: 'M',
      label: 'Transit & Walkability Radar',
      description: 'Distances to Sadar PS (15s), Sumos, and PB center',
      icon: Compass,
      action: () => scrollTo('walkability-radar'),
      badge: 'Radar',
    },
    {
      key: 'H',
      label: 'Mountain Host Guarantees',
      description: '24/7 open door, 42°C showers, unbroken quiet',
      icon: ShieldCheck,
      action: () => scrollTo('host-commitments'),
      badge: 'Guarantees',
    },
    {
      key: 'L',
      label: 'Location & Taxi Driver Note',
      description: '1-click Khasi/Hindi driver instructions & map',
      icon: MapPin,
      action: () => scrollTo('location'),
      badge: 'Directions',
    },
    {
      key: 'F',
      label: 'Direct Host FAQ',
      description: 'Instant answers on check-in, sumos, luggage & lock',
      icon: HelpCircle,
      action: () => scrollTo('faq'),
      badge: 'Answers',
    },
    {
      key: 'W',
      label: 'Direct WhatsApp Concierge',
      description: 'Chat directly with on-site host (+91 99573 94551)',
      icon: MessageSquare,
      action: openWhatsApp,
      badge: '<15m Reply',
    },
    {
      key: 'O',
      label: 'Host Console & Operations',
      description: 'Admin login: manage booked bunks, history, and media (Shift+A)',
      icon: Lock,
      action: () => {
        window.location.hash = '#/admin';
        setIsOpen(false);
      },
      badge: 'Host Portal',
    },
  ], [scrollTo, toggleSoundscape, openWhatsApp]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === '?' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      // Shift + A to open Host Console directly
      if (e.shiftKey && e.key.toUpperCase() === 'A') {
        e.preventDefault();
        window.location.hash = '#/admin';
        setIsOpen(false);
        return;
      }

      // If modal is open or user hits single key
      const pressedKey = e.key.toUpperCase();
      const match = shortcuts.find((s) => s.key === pressedKey);
      if (match) {
        e.preventDefault();
        match.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, shortcuts]);

  return (
    <>
      {/* Floating Bottom Quick HUD Trigger Pill */}
      <aside 
        aria-label="Keyboard Shortcuts and Quick Navigation"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:block"
      >
        <button
          onClick={() => setIsOpen(true)}
          type="button"
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071912]/90 hover:bg-[#071912] backdrop-blur-md text-[#F7F4EC] border border-[#C89A3D]/40 hover:border-[#C89A3D] text-[11px] font-mono tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 active:scale-95"
          title="Press ? or K for Quick Navigation Shortcuts"
        >
          <Sparkles className="w-3 h-3 text-[#C89A3D] animate-pulse" />
          <span className="text-[#F7F4EC]/90 font-sans font-medium">Quick Nav</span>
          <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-[#C89A3D] font-mono border border-white/10 group-hover:bg-[#C89A3D]/20">
            ? / K
          </span>
        </button>
      </aside>

      {/* Modal Dialog */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" 
          role="dialog" 
          aria-modal="true"
          aria-labelledby="shortcuts-title"
        >
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-[#071912]/80 backdrop-blur-md transition-opacity" 
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Dialog Container */}
          <div className="relative w-full max-w-2xl bg-[#0A241A] border border-[#C89A3D]/40 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#123B2A] flex items-center justify-between bg-[#071912]/90">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D]">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 id="shortcuts-title" className="font-serif text-lg font-bold text-[#F7F4EC]">
                    Sanctuary Quick Navigation
                  </h3>
                  <p className="text-[11px] text-[#F7F4EC]/70">
                    Press any letter on your keyboard to instantly teleport
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-[#F7F4EC]/60 border border-white/10">
                  ESC to close
                </kbd>
                <button
                  onClick={() => setIsOpen(false)}
                  type="button"
                  className="p-1.5 rounded-lg text-[#F7F4EC]/60 hover:text-[#F7F4EC] hover:bg-white/10 transition-colors"
                  aria-label="Close shortcuts modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Shortcuts List */}
            <div className="p-4 sm:p-6 max-h-[65vh] overflow-y-auto space-y-2">
              {shortcuts.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.key}
                    onClick={s.action}
                    type="button"
                    className="w-full group p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#C89A3D]/40 transition-all duration-150 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-lg bg-[#123B2A]/60 group-hover:bg-[#123B2A] border border-white/10 group-hover:border-[#C89A3D]/50 flex items-center justify-center text-[#C89A3D] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#F7F4EC] group-hover:text-[#C89A3D] transition-colors flex items-center gap-2">
                          <span>{s.label}</span>
                          {s.badge && (
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-[#C89A3D] font-mono">
                              {s.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#F7F4EC]/60 font-light">
                          {s.description}
                        </div>
                      </div>
                    </div>

                    <kbd className="px-2.5 py-1 rounded-md bg-[#123B2A] group-hover:bg-[#C89A3D] text-[#C89A3D] group-hover:text-[#071912] font-mono text-xs font-bold border border-[#C89A3D]/40 transition-colors shadow-sm">
                      {s.key}
                    </kbd>
                  </button>
                );
              })}
            </div>

            {/* Footer Tip */}
            <div className="px-6 py-3.5 bg-[#071912]/90 border-t border-[#123B2A] flex items-center justify-between text-[11px] text-[#F7F4EC]/60">
              <span>Shillong Altitude: 1,496m &bull; Thana Road, Police Bazar</span>
              <span className="font-mono text-[#C89A3D]">₹500 / night flat</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
