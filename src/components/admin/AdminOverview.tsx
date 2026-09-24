import React from 'react';
import { 
  BedDouble, 
  Radio, 
  ArrowRight, 
  User, 
  Phone, 
  Clock, 
  Receipt, 
  Plus, 
  FilePlus2, 
  UserCheck, 
  Image, 
  Sliders, 
  Megaphone, 
  ShieldCheck, 
  Calendar, 
  CheckCircle2
} from 'lucide-react';
import { useDorm } from '../../context/useDorm';
import type { BunkPod, AdminTabType } from '../../types/dorm';

interface AdminOverviewProps {
  onOpenCheckIn: (podId: number) => void;
  onCheckOut: (bunk: BunkPod) => void;
  onOpenReceipt: (guest: {
    name: string;
    phone: string;
    podName: string;
    checkIn: string;
    checkOut: string;
    members: number;
    amountPaid?: number;
    folio?: string;
  }) => void;
  onNavigateTab: (tab: AdminTabType) => void;
  onOpenAddHistory: () => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  onOpenCheckIn,
  onCheckOut,
  onOpenReceipt,
  onNavigateTab,
  onOpenAddHistory,
}) => {
  const { state, stats, roomFinders } = useDorm();

  // Get current date formatted for display
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* 1. Executive Top Header & Live Telemetry */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#0A241A] p-5 sm:p-6 rounded-3xl border border-[#C89A3D]/30 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs uppercase font-mono tracking-widest text-[#C89A3D] font-bold">
              Shillong Control Center &bull; Executive Dashboard
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F4EC]">
            Today&apos;s Operations Overview
          </h1>
          <p className="text-xs sm:text-sm text-[#F7F4EC]/70 mt-1">
            {currentDate} &bull; Thana Road, Police Bazar &bull; {stats.totalBunks} Live Pods Monitored
          </p>
        </div>

        {/* Live Visitor Signal Pill */}
        <div className="flex items-center gap-3 bg-black/40 px-4 py-3 rounded-2xl border border-white/10 shrink-0">
          <div className="p-2 rounded-xl bg-[#C89A3D]/20 text-[#C89A3D] shrink-0 relative">
            <span className="w-2 h-2 rounded-full bg-[#25D366] absolute -top-0.5 -right-0.5 animate-ping" />
            <Radio className="w-4 h-4 text-[#C89A3D]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#C89A3D] font-mono">
                {roomFinders.length > 0 ? `${roomFinders.length} Active Signal${roomFinders.length > 1 ? 's' : ''}` : 'Live Telemetry'}
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">
                Monitoring
              </span>
            </div>
            <p className="text-[11px] text-[#F7F4EC]/80 truncate max-w-[280px] sm:max-w-xs mt-0.5">
              {roomFinders.length > 0 
                ? roomFinders[0].action
                : 'Tracking travelers searching for bunks on website...'}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Top 4 High-Priority KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Available Today */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A241A] border border-emerald-500/30 shadow-md">
          <div className="flex items-center justify-between text-xs text-emerald-400 font-mono mb-1">
            <span>AVAILABLE TODAY</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold font-serif text-[#F7F4EC]">
            {stats.availableCount} <span className="text-sm font-normal text-white/50">/ {stats.totalBunks}</span>
          </div>
          <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Ready for incoming travelers</p>
        </div>

        {/* Booked Tonight */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A241A] border border-amber-500/30 shadow-md">
          <div className="flex items-center justify-between text-xs text-amber-400 font-mono mb-1">
            <span>BOOKED TONIGHT</span>
            <span className="w-2 h-2 rounded-full bg-amber-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold font-serif text-[#F7F4EC]">
            {stats.bookedCount} <span className="text-sm font-normal text-white/50">/ {stats.totalBunks}</span>
          </div>
          <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Active guests currently residing</p>
        </div>

        {/* Occupancy Rate */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A241A] border border-blue-500/30 shadow-md">
          <div className="flex items-center justify-between text-xs text-blue-400 font-mono mb-1">
            <span>OCCUPANCY RATE</span>
            <span className="w-2 h-2 rounded-full bg-blue-400" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold font-serif text-[#F7F4EC]">
            {stats.occupancyPercent}%
          </div>
          <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Reflected on live website</p>
        </div>

        {/* Standard Nightly Rate */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A241A] border border-[#C89A3D]/30 shadow-md">
          <div className="flex items-center justify-between text-xs text-[#C89A3D] font-mono mb-1">
            <span>STANDARD RATE</span>
            <span className="w-2 h-2 rounded-full bg-[#C89A3D]" />
          </div>
          <div className="text-3xl sm:text-4xl font-bold font-serif text-[#C89A3D]">
            ₹{state.pricePerNight} <span className="text-sm font-normal text-white/50">/ nt</span>
          </div>
          <button
            onClick={() => onNavigateTab('inventory')}
            className="text-[11px] text-[#C89A3D]/80 hover:text-[#C89A3D] underline mt-1 flex items-center gap-1 cursor-pointer"
          >
            Adjust base rate &rarr;
          </button>
        </div>
      </div>

      {/* 3. Compact Pods Status Board (Zero Clutter Room Rack) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0A241A] border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-[#C89A3D]" />
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#F7F4EC]">
                Live Pod Status Rack
              </h2>
            </div>
            <p className="text-xs text-[#F7F4EC]/70 mt-0.5">
              Instant visual overview of all {state.bunks.length} pods. Check in guests or release beds in 1 click.
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('inventory')}
            type="button"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold tracking-wider transition-colors shrink-0 cursor-pointer border border-white/10"
          >
            <span>Full Pod Management & Capacity</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C89A3D]" />
          </button>
        </div>

        {/* 10 Pod Compact Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {state.bunks.map((bunk) => {
            const isBooked = bunk.status === 'booked';
            const isMaint = bunk.status === 'maintenance';

            return (
              <div
                key={bunk.id}
                className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isBooked
                    ? 'bg-amber-950/20 border-amber-500/40 shadow-sm'
                    : isMaint
                    ? 'bg-rose-950/20 border-rose-500/40'
                    : 'bg-emerald-950/20 border-emerald-500/30'
                }`}
              >
                <div>
                  {/* Pod Header */}
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-serif font-bold text-base text-[#F7F4EC]">
                      {bunk.name}
                    </span>
                    <span
                      className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded-full font-bold ${
                        isBooked
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : isMaint
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      {bunk.status}
                    </span>
                  </div>

                  <div className="text-[10px] text-[#C89A3D] font-mono mb-2">
                    {bunk.tier} Bunk
                  </div>

                  {/* Guest Info if Booked */}
                  {isBooked && bunk.currentGuest ? (
                    <div className="p-2 rounded-xl bg-black/40 border border-white/5 space-y-0.5 text-xs mb-2.5">
                      <div className="font-semibold text-white truncate flex items-center gap-1 text-[11px]">
                        <User className="w-3 h-3 text-[#C89A3D] shrink-0" />
                        <span className="truncate">{bunk.currentGuest.name}</span>
                      </div>
                      <div className="text-[10px] text-white/70 truncate flex items-center gap-1 font-mono">
                        <Phone className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                        <span>{bunk.currentGuest.phone}</span>
                      </div>
                      <div className="text-[10px] text-white/50 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-[#C89A3D] shrink-0" />
                        <span>Out: {bunk.currentGuest.checkOut}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-3 text-center text-[11px] text-emerald-400/80 font-medium">
                      ✓ Clean &amp; Available
                    </div>
                  )}
                </div>

                {/* Quick Action Button */}
                <div className="pt-2 border-t border-white/10">
                  {isBooked && bunk.currentGuest ? (
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => onCheckOut(bunk)}
                        type="button"
                        className="py-1 px-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30 text-[10px] font-semibold transition-colors cursor-pointer text-center"
                      >
                        Check Out
                      </button>
                      <button
                        onClick={() => {
                          if (bunk.currentGuest) {
                            onOpenReceipt({
                              name: bunk.currentGuest.name,
                              phone: bunk.currentGuest.phone,
                              podName: bunk.name,
                              checkIn: bunk.currentGuest.checkIn,
                              checkOut: bunk.currentGuest.checkOut,
                              members: bunk.currentGuest.members,
                            });
                          }
                        }}
                        type="button"
                        className="py-1 px-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/30 text-[10px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
                        title="View or Send Guest Receipt"
                      >
                        <Receipt className="w-2.5 h-2.5" />
                        <span>Receipt</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onOpenCheckIn(bunk.id)}
                      type="button"
                      className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3 h-3" />
                      <span>+ Check In Guest</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Quick Modules Hub ("Baki Sab Link Se Dikhao") */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F7F4EC]">
            Management Modules &amp; Sub-Pages
          </h2>
          <p className="text-xs text-[#F7F4EC]/70 mt-0.5">
            Everything is neatly categorized. Tap any module link below or use the top navigation bar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1: Live Pods Inventory */}
          <div 
            onClick={() => onNavigateTab('inventory')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <BedDouble className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                  {stats.availableCount} of {stats.totalBunks} Free
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Live Pods &amp; Inventory Management
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Add Pod 11/12 templates, configure bunk perks, adjust standard nightly pricing, and manage capacity.
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Open Pods Manager</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Historical Guest Ledger (Sadar PS) */}
          <div 
            onClick={() => onNavigateTab('history')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C89A3D]/20 text-[#C89A3D]">
                  {state.history.length} Record{state.history.length !== 1 ? 's' : ''}
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Guest Ledger &amp; Sadar PS Register
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Inspect who stayed yesterday, last week, or month. Filter, search, log past walk-ins, and export CSV.
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Open Guest Ledger</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Gallery Media CMS */}
          <div 
            onClick={() => onNavigateTab('media')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <Image className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300">
                  {state.photos.length} Photos
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Gallery Media &amp; Photos CMS
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Upload new photos via URL or local device, set categories (*Dormitory, Privacy, Comforts*), captions, and tags.
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Open Media CMS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Section Visibility (No-Code) */}
          <div 
            onClick={() => onNavigateTab('visibility')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <Sliders className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                  12 Sections
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Public Section Visibility (No-Code)
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Turn any feature ON or OFF on the customer website (Curtain Simulator, 2D Floorplan, Calculator, etc.).
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Configure Sections</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Mountain Broadcast Notice */}
          <div 
            onClick={() => onNavigateTab('broadcast')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <Megaphone className="w-5 h-5" />
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    state.announcement.active
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-white/10 text-white/50'
                  }`}
                >
                  {state.announcement.active ? 'Active Notice' : 'Disabled'}
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Mountain Broadcast Notice
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Broadcast instant highway fog warnings, midnight check-in alerts, or seasonal notices on the customer header.
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Edit Broadcast Notice</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 6: Security & Password */}
          <div 
            onClick={() => onNavigateTab('security')}
            className="p-5 rounded-2xl bg-[#0A241A] border border-white/10 hover:border-[#C89A3D]/60 transition-all duration-200 cursor-pointer group flex flex-col justify-between shadow-md"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D] group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                  Protected
                </span>
              </div>
              <h3 className="font-serif font-bold text-base text-white group-hover:text-[#C89A3D] transition-colors">
                Host Security &amp; Credentials
              </h3>
              <p className="text-xs text-[#F7F4EC]/65 mt-1 leading-relaxed">
                Change host console password, inspect verified credentials ({state.credentials.email}), or restore defaults.
              </p>
            </div>
            <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C89A3D]">
              <span>Security Settings</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

      {/* 5. Recent Activity & Stays Snapshot */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0A241A] border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#C89A3D]" />
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#F7F4EC]">
                Recent Guest Register Entries
              </h2>
            </div>
            <p className="text-xs text-[#F7F4EC]/70 mt-0.5">
              Latest tourist stays archived for Shillong Sadar Police Station reporting.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAddHistory}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer border border-white/10"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span>+ Log Past Stay</span>
            </button>

            <button
              onClick={() => onNavigateTab('history')}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>View Full Ledger ({state.history.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {state.history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#F7F4EC]">
              <thead className="bg-[#071912] text-[10px] uppercase font-mono text-[#C89A3D] border-b border-white/10">
                <tr>
                  <th className="py-2.5 px-3">Guest Name</th>
                  <th className="py-2.5 px-3">Phone</th>
                  <th className="py-2.5 px-3">Pod Assigned</th>
                  <th className="py-2.5 px-3">Stay Dates</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans">
                {state.history.slice(0, 4).map((rec) => (
                  <tr key={rec.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-white">
                      {rec.guestName}
                      {rec.members > 1 && (
                        <span className="text-[10px] text-white/50 ml-1 font-normal">
                          (+{rec.members - 1})
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-white/80">{rec.phone}</td>
                    <td className="py-2.5 px-3 text-[#C89A3D] font-mono">{rec.podName}</td>
                    <td className="py-2.5 px-3 text-white/70">
                      {rec.checkInDate} &rarr; {rec.checkOutDate} ({rec.durationNights}n)
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">
                      ₹{rec.amountPaid}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => {
                          onOpenReceipt({
                            name: rec.guestName,
                            phone: rec.phone,
                            podName: rec.podName,
                            checkIn: rec.checkInDate,
                            checkOut: rec.checkOutDate,
                            members: rec.members,
                            amountPaid: rec.amountPaid,
                          });
                        }}
                        type="button"
                        className="p-1 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Receipt className="w-3 h-3" />
                        <span>Receipt</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-white/50 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400/60 mx-auto" />
            <p>No past stays logged yet. Completed stays are automatically archived here.</p>
            <p className="text-[11px] text-white/40">
              You can also use &ldquo;+ Log Past Stay&rdquo; to manually register guests who stayed yesterday or last week.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
