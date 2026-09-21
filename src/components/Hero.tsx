import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, CloudFog, Sparkles } from 'lucide-react';
import { useDorm } from '../context/useDorm';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { stats, state } = useDorm();

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#071912]"
      aria-label="Welcome to The Shasti's Dormitory"
    >
      {/* Cinematic Background Image with Ken Burns Zoom & Film Grain */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85"
          alt="Misty pine mountains and dramatic clouds of Meghalaya, Shillong"
          className="w-full h-full object-cover object-center animate-ken-burns"
          loading="eager"
        />
        {/* Film grain texture */}
        <div className="absolute inset-0 film-grain pointer-events-none opacity-40 mix-blend-overlay" />
        
        {/* Layered cinematic vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071912] via-[#0A241A]/75 to-[#071912]/85" />
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-[#071912]/40 to-[#071912]/90" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Top Geographic & Atmosphere Status */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F7F4EC]/10 backdrop-blur-md border border-[#F7F4EC]/20 text-[#F7F4EC]">
              <Compass className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span className="text-[10px] sm:text-xs tracking-wider sm:tracking-[0.22em] uppercase font-semibold">
                25.5788° N, 91.8833° E &bull; Alt 1,525m
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#C89A3D]/20 backdrop-blur-md border border-[#C89A3D]/30 text-[#C89A3D]">
              <CloudFog className="w-3.5 h-3.5" />
              <span className="text-[10px] sm:text-xs tracking-wider uppercase font-medium">
                16°C &bull; Pine Mist &bull; AQI 18
              </span>
            </div>
          </motion.div>

          {/* Large Headline (Editorial Serif) */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-medium tracking-tight text-[#F7F4EC] leading-[1.04] mb-6"
          >
            The Shasti&apos;s
            <span className="block italic font-normal text-[#F7F4EC]/95 tracking-normal">
              Dormitory
            </span>
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base sm:text-lg md:text-xl text-[#F7F4EC]/90 font-light leading-relaxed mb-10"
          >
            A quiet, secure sanctuary amidst Shillong&apos;s bustling mountain pulse. Welcoming solo explorers, groups, and remote professionals at ₹500/night.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-10"
          >
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded bg-[#C89A3D] text-[#071912] hover:bg-[#E0B45C] transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-[0.98]"
            >
              <span>Book Your Stay &bull; ₹{state.pricePerNight}</span>
              <ArrowUpRight className="w-4 h-4 text-[#071912]" />
            </a>

            <a
              href="#floorplan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4 rounded bg-[#F7F4EC]/10 backdrop-blur-md text-[#F7F4EC] border border-[#F7F4EC]/20 hover:bg-[#F7F4EC]/20 transition-all duration-200 active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span>Interactive Pod Floorplan</span>
            </a>
          </motion.div>

          {/* Live Availability & Active Explorers Double Ticker */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-wrap items-center justify-center gap-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123B2A]/80 backdrop-blur-md border border-[#25D366]/30 text-xs font-medium text-[#F7F4EC]">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
              <span>
                {stats.availableCount > 0 
                  ? `Live: ${stats.availableCount} of ${stats.totalBunks} Curtained Bunks Available Tonight · Check-in Anytime`
                  : 'Live: All Bunks Booked Tonight · Advance Bookings Open'}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#071912]/80 backdrop-blur-md border border-[#C89A3D]/40 text-xs font-medium text-[#C89A3D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
              <span>{stats.bookedCount > 0 ? `${stats.bookedCount} active guests staying` : '3 explorers viewing bunks for tonight'}</span>
            </div>
          </motion.div>

          {/* Key Stat Chips (Appears Last in Stagger) */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-2 sm:gap-6 pt-8 border-t border-[#F7F4EC]/15 max-w-2xl w-full"
          >

            <div className="flex flex-col items-center">
              <span className="text-sm sm:text-base font-bold tracking-wider text-[#C89A3D] uppercase">
                ₹500 / Night
              </span>
              <span className="text-[10px] sm:text-xs text-[#F7F4EC]/70 uppercase tracking-widest mt-0.5">
                Transparent Rate
              </span>
            </div>

            <div className="flex flex-col items-center border-x border-[#F7F4EC]/15">
              <span className="text-sm sm:text-base font-bold tracking-wider text-[#F7F4EC] uppercase">
                24/7 Security
              </span>
              <span className="text-[10px] sm:text-xs text-[#F7F4EC]/70 uppercase tracking-widest mt-0.5">
                Guarded Entry
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-sm sm:text-base font-bold tracking-wider text-[#F7F4EC] uppercase">
                Co-Ed Dorm
              </span>
              <span className="text-[10px] sm:text-xs text-[#F7F4EC]/70 uppercase tracking-widest mt-0.5">
                Privacy Curtains
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Cue */}
      <a
        href="#value-strip"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-[#F7F4EC]/60 hover:text-[#F7F4EC] transition-colors flex flex-col items-center gap-1.5 focus:outline-none"
        aria-label="Scroll down to value strip"
      >
        <span className="text-[9px] uppercase tracking-[0.25em]">Discover</span>
        <ArrowDown className="w-3.5 h-3.5 motion-safe:animate-bounce" />
      </a>
    </section>
  );
};
