import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Moon, Sun, Sparkles, Shield, Lock, Zap } from 'lucide-react';

export const CurtainSimulator: React.FC = () => {
  // Slider position percentage (0 = fully open, 100 = fully closed curtain)
  const [sliderPosition, setSliderPosition] = useState<number>(65);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isLampOn, setIsLampOn] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 5), 95);
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches.length > 0) handleMove(e.touches[0].clientX);
    };
    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEnd);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging, handleMove]);

  return (
    <section className="py-20 sm:py-28 bg-[#071912] text-[#F7F4EC] relative overflow-hidden" aria-label="Interactive Privacy Curtain Simulator">
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 film-grain opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#123B2A]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C89A3D]">
              Tactile Interactive Demo
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EC] leading-[1.12]">
            Experience the <br className="hidden sm:inline" />
            <span className="italic font-light">Privacy Curtain Slider</span>
          </h2>
          <p className="text-sm sm:text-base text-[#F7F4EC]/80 mt-4 font-light leading-relaxed max-w-xl mx-auto">
            In our co-ed dormitory, every bed features a heavy-duty blackout curtain. Slide left and right to see how open camaraderie transforms into your personal sanctuary.
          </p>

          {/* Quick Preset Buttons & Lamp Toggle */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setSliderPosition(15)}
              type="button"
              className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all ${
                sliderPosition < 30
                  ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D]'
                  : 'bg-[#F7F4EC]/10 text-[#F7F4EC] border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20'
              }`}
            >
              Open Bunk View (15%)
            </button>
            <button
              onClick={() => setSliderPosition(50)}
              type="button"
              className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all ${
                sliderPosition >= 30 && sliderPosition <= 70
                  ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D]'
                  : 'bg-[#F7F4EC]/10 text-[#F7F4EC] border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20'
              }`}
            >
              Half Drawn (50%)
            </button>
            <button
              onClick={() => setSliderPosition(90)}
              type="button"
              className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-all ${
                sliderPosition > 70
                  ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D]'
                  : 'bg-[#F7F4EC]/10 text-[#F7F4EC] border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20'
              }`}
            >
              Full Blackout Pod (90%)
            </button>

            {/* Bedside Lamp Switch */}
            <button
              type="button"
              onClick={() => setIsLampOn(!isLampOn)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full border transition-all ${
                isLampOn
                  ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D] shadow-[0_0_12px_rgba(200,154,61,0.5)]'
                  : 'bg-[#F7F4EC]/10 text-[#F7F4EC] border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Lamp: {isLampOn ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Split-Screen Curtain Slider Box */}
        <div
          ref={containerRef}
          className="relative w-full h-[360px] sm:h-[480px] md:h-[540px] rounded-2xl overflow-hidden border-2 border-[#C89A3D]/40 shadow-2xl select-none cursor-ew-resize group bg-[#0A241A]"
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          {/* Layer 1: The Open Cozy Bunk Interior (Full width underneath) */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1600&q=85"
              alt="Inside dormitory bed with clean linen and reading light"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071912]/80 via-transparent to-[#071912]/30" />
            
            {/* Dynamic Bedside Lamp Warm Glow */}
            {isLampOn ? (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(200,154,61,0.35),transparent_65%)] pointer-events-none transition-opacity duration-500" />
            ) : (
              <div className="absolute inset-0 bg-black/60 pointer-events-none transition-opacity duration-500" />
            )}
            
            {/* Open Interior Information Overlay */}
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 max-w-[190px] sm:max-w-xs p-2.5 sm:p-4 rounded-xl bg-[#071912]/85 backdrop-blur-md border border-[#F7F4EC]/15 text-[#F7F4EC]">
              <div className="flex items-center gap-1.5 text-[#C89A3D] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">
                <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Interior View &bull; {isLampOn ? 'Lamp Lit' : 'Night Dark'}</span>
              </div>
              <h3 className="font-serif text-sm sm:text-lg font-bold">Personal Comfort</h3>
              <p className="text-[10px] sm:text-xs text-[#F7F4EC]/80 font-light mt-0.5 sm:mt-1 line-clamp-2 sm:line-clamp-none">
                Sanitized bedding, charging socket, warm quilt, and reading light.
              </p>
            </div>
          </div>

          {/* Layer 2: The Drawn Blackout Privacy Curtain (Clipped by slider position) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85"
              alt="Blackout privacy curtain drawn shut on dormitory bunk"
              className="w-full h-full object-cover"
            />
            {/* Heavy woven curtain texture shading */}
            <div className="absolute inset-0 bg-[#071912]/60 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40" />

            {/* Curtain Closed Overlay */}
            <div className="absolute top-3 right-3 sm:top-6 sm:right-6 max-w-[190px] sm:max-w-xs p-2.5 sm:p-4 rounded-xl bg-[#0A241A]/90 backdrop-blur-md border border-[#C89A3D]/30 text-[#F7F4EC] text-right">
              <div className="flex items-center justify-end gap-1.5 text-[#C89A3D] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">
                <span>Blackout Pod</span>
                <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <h3 className="font-serif text-sm sm:text-lg font-bold">Total Solitude</h3>
              <p className="text-[10px] sm:text-xs text-[#F7F4EC]/80 font-light mt-0.5 sm:mt-1 line-clamp-2 sm:line-clamp-none">
                Complete visual blackout. Sleep or relax with 100% personal privacy.
              </p>
            </div>
          </div>


          {/* Vertical Brass Divider Bar & Draggable Handle */}
          <div
            className="absolute inset-y-0 -translate-x-1/2 z-30 flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Hairline Brass Rod */}
            <div className="w-1 h-full bg-[#C89A3D] shadow-[0_0_15px_rgba(200,154,61,0.6)]" />

            {/* Draggable Brass Grip */}
            <div className="absolute w-12 h-12 rounded-full bg-[#071912] border-2 border-[#C89A3D] text-[#C89A3D] shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform cursor-grab active:cursor-grabbing pointer-events-auto">
              <div className="flex items-center gap-1 font-mono text-xs font-bold">
                <span>&lsaquo;</span>
                <span className="w-1 h-3 bg-[#C89A3D] rounded-full" />
                <span>&rsaquo;</span>
              </div>
            </div>
          </div>

          {/* Real-time Status Badge Bottom-Center */}
          <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#071912]/90 backdrop-blur-md border border-[#C89A3D]/40 text-[#F7F4EC] text-[11px] sm:text-xs font-medium flex items-center gap-1.5 sm:gap-2 shadow-lg whitespace-nowrap">
            <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C89A3D]" />
            <span>Curtain Enclosed: <strong>{Math.round(sliderPosition)}%</strong></span>
            <span className="hidden sm:inline text-[#C89A3D]">&bull; ₹500/night Standard</span>
          </div>
        </div>

        {/* Tactile Highlights Under Slider */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-xl bg-[#123B2A]/40 border border-[#F7F4EC]/10">
            <Shield className="w-5 h-5 text-[#C89A3D] mx-auto mb-1.5" />
            <div className="text-xs font-bold uppercase tracking-wider text-[#F7F4EC]">Co-Ed Friendly</div>
            <div className="text-[11px] text-[#F7F4EC]/70 mt-0.5">Ideal for solo female travellers &amp; students</div>
          </div>

          <div className="p-4 rounded-xl bg-[#123B2A]/40 border border-[#F7F4EC]/10">
            <Moon className="w-5 h-5 text-[#C89A3D] mx-auto mb-1.5" />
            <div className="text-xs font-bold uppercase tracking-wider text-[#F7F4EC]">Zero Light Leak</div>
            <div className="text-[11px] text-[#F7F4EC]/70 mt-0.5">Sleep soundly even if room lights are on</div>
          </div>

          <div className="p-4 rounded-xl bg-[#123B2A]/40 border border-[#F7F4EC]/10">
            <Sparkles className="w-5 h-5 text-[#C89A3D] mx-auto mb-1.5" />
            <div className="text-xs font-bold uppercase tracking-wider text-[#F7F4EC]">Individual Pod Feel</div>
            <div className="text-[11px] text-[#F7F4EC]/70 mt-0.5">Boutique experience at true dormitory rates</div>
          </div>
        </div>

      </div>
    </section>
  );
};
