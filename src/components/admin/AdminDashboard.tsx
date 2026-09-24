import React, { useState, useMemo, useEffect } from 'react';
import { 
  BedDouble, 
  ExternalLink, 
  Plus, 
  Trash2, 
  Download, 
  Search, 
  UserCheck, 
  Clock, 
  KeyRound, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Phone, 
  User, 
  LogOut,
  FilePlus2,
  Calendar,
  Layers,
  Radio,
  Receipt,
  X
} from 'lucide-react';
import { useDorm } from '../../context/useDorm';
import { ReceiptModal } from '../ReceiptModal';
import { AdminOverview } from './AdminOverview';
import type { GalleryPhoto } from '../../types';
import type { BookingReceipt, BunkPod, AdminTabType } from '../../types/dorm';

interface AdminDashboardProps {
  onBackToPublic: () => void;
}

type TabType = AdminTabType;

function generateDeterministicFolio(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const positive = (Math.abs(hash) % 9000) + 1000;
  return `SHASTI-REC-2026-${positive}`;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToPublic }) => {
  const { 
    state, 
    roomFinders,
    logout, 
    changePassword, 
    checkInGuest, 
    checkOutGuest, 
    setBunkStatus, 
    addPod,
    deletePod,
    addHistoricalRecord,
    deleteHistoricalRecord,
    toggleSection, 
    updateAnnouncement, 
    addPhoto, 
    deletePhoto, 
    resetPhotos, 
    updatePricePerNight, 
    resetToDefaults, 
    stats 
  } = useDorm();

  const getTabFromHash = (): TabType => {
    const hash = window.location.hash.toLowerCase();
    if (hash.includes('/bunk') || hash.includes('/inventory') || hash.includes('/pods')) return 'inventory';
    if (hash.includes('/history') || hash.includes('/ledger') || hash.includes('/guest')) return 'history';
    if (hash.includes('/media') || hash.includes('/photo')) return 'media';
    if (hash.includes('/visibility') || hash.includes('/section')) return 'visibility';
    if (hash.includes('/broadcast') || hash.includes('/notice') || hash.includes('/announcement')) return 'broadcast';
    if (hash.includes('/security') || hash.includes('/password')) return 'security';
    return 'overview';
  };

  const [activeTab, setActiveTabState] = useState<TabType>(getTabFromHash);

  const handleTabChange = (tab: TabType) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const targetHash = activeTab === 'overview' ? '#/admin' : `#/admin/${activeTab}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [activeTab]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTabState(getTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Check-In Modal State
  const [checkInPodId, setCheckInPodId] = useState<number | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('+91 ');
  const [guestMembers, setGuestMembers] = useState(1);
  const [checkInDate, setCheckInDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [checkOutDate, setCheckOutDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [guestNotes, setGuestNotes] = useState('');

  // Add Pod Modal State
  const [isAddPodOpen, setIsAddPodOpen] = useState(false);
  const [newPodName, setNewPodName] = useState('');
  const [newPodTier, setNewPodTier] = useState<'Lower' | 'Upper'>('Lower');
  const [newPodType, setNewPodType] = useState('Lower Bunk & Direct Luggage Bay');

  // Add History Modal State
  const [isAddHistoryOpen, setIsAddHistoryOpen] = useState(false);
  const [histGuestName, setHistGuestName] = useState('');
  const [histPhone, setHistPhone] = useState('+91 ');
  const [histPodName, setHistPodName] = useState('Pod 01 (Lower)');
  const [histMembers, setHistMembers] = useState(1);
  const [histCheckIn, setHistCheckIn] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 2);
    return d.toISOString().split('T')[0];
  });
  const [histCheckOut, setHistCheckOut] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
  });
  const [histNights, setHistNights] = useState(1);
  const [histAmount, setHistAmount] = useState(500);
  const [histCity, setHistCity] = useState('');
  const [histIdType, setHistIdType] = useState('Aadhaar Verified');

  // History Filter State
  const [historyFilter, setHistoryFilter] = useState<'all' | 'today' | 'yesterday' | 'week' | 'month'>('all');
  const [historySearch, setHistorySearch] = useState('');

  // Media Modal State
  const [isAddPhotoOpen, setIsAddPhotoOpen] = useState(false);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<GalleryPhoto['category']>('Bunks & Privacy');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoSrc, setPhotoSrc] = useState('');

  // Receipt & Departure States
  const [selectedReceipt, setSelectedReceipt] = useState<BookingReceipt | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [departureGuest, setDepartureGuest] = useState<{
    name: string;
    phone: string;
    podName: string;
  } | null>(null);

  const openReceiptForGuest = (guest: {
    name: string;
    phone: string;
    podName: string;
    checkIn: string;
    checkOut: string;
    members: number;
    amountPaid?: number;
    folio?: string;
  }) => {
    const cleanP = guest.phone.replace(/\D/g, '');
    const existing = (state.receipts || []).find(
      (r) => r.phone.replace(/\D/g, '') === cleanP
    );
    if (existing) {
      setSelectedReceipt(existing);
      setShowReceiptModal(true);
      return;
    }

    const start = new Date(guest.checkIn);
    const end = new Date(guest.checkOut);
    const diffTime = end.getTime() - start.getTime();
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    const rate = state.pricePerNight || 500;
    const totalAmount = guest.amountPaid || (nights * (guest.members || 1) * rate);

    const generatedReceipt: BookingReceipt = {
      receiptNumber: guest.folio || generateDeterministicFolio(guest.name + guest.phone),
      guestName: guest.name,
      phone: guest.phone,
      members: guest.members || 1,
      podNames: [guest.podName],
      bunkTierPreference: 'ASSIGNED BUNK',
      checkInDate: guest.checkIn,
      checkOutDate: guest.checkOut,
      nights,
      ratePerNight: rate,
      subtotal: totalAmount,
      taxes: 0,
      totalAmount,
      paymentStatus: 'PAID & CONFIRMED',
      paymentMethod: 'Pay at Reception',
      bookingTimestamp: new Date().toISOString(),
    };

    setSelectedReceipt(generatedReceipt);
    setShowReceiptModal(true);
  };

  const handleCheckOutWithFarewell = (bunk: BunkPod) => {
    if (bunk.currentGuest) {
      setDepartureGuest({
        name: bunk.currentGuest.name,
        phone: bunk.currentGuest.phone,
        podName: bunk.name,
      });
    }
    checkOutGuest(bunk.id);
  };
  const [photoTag, setPhotoTag] = useState('Dormitory');

  // Change Password State
  const [currPassword, setCurrPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMessage, setPwdMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Price Setting State
  const [tempPrice, setTempPrice] = useState(state.pricePerNight);

  // Announcement Draft State
  const [announcementMsg, setAnnouncementMsg] = useState(state.announcement.message);
  const [announcementActive, setAnnouncementActive] = useState(state.announcement.active);
  const [announcementType, setAnnouncementType] = useState(state.announcement.type);

  // Handle Check-in submit
  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkInPodId || !guestName.trim()) return;

    checkInGuest(checkInPodId, {
      name: guestName.trim(),
      phone: guestPhone.trim(),
      checkIn: checkInDate,
      checkOut: checkOutDate,
      members: guestMembers,
      notes: guestNotes.trim(),
    });

    setCheckInPodId(null);
    setGuestName('');
    setGuestPhone('+91 ');
    setGuestMembers(1);
    setGuestNotes('');
  };

  // Handle Add Pod submit
  const handleAddPodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newPodName.trim() || `Pod ${state.bunks.length + 1 < 10 ? '0' + (state.bunks.length + 1) : state.bunks.length + 1}`;
    addPod({
      name,
      tier: newPodTier,
      type: newPodType.trim() || `${newPodTier} Bunk Sanctuary`,
    });
    setIsAddPodOpen(false);
    setNewPodName('');
  };

  // Handle Add History Record submit
  const handleAddHistorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!histGuestName.trim()) return;

    addHistoricalRecord({
      guestName: histGuestName.trim(),
      phone: histPhone.trim(),
      podName: histPodName,
      members: histMembers,
      checkInDate: histCheckIn,
      checkOutDate: histCheckOut,
      durationNights: histNights,
      amountPaid: histAmount,
      originCity: histCity.trim() || 'Verified Guest',
      idProofType: histIdType,
    });

    setIsAddHistoryOpen(false);
    setHistGuestName('');
    setHistPhone('+91 ');
    setHistCity('');
  };

  // Filtered History
  const filteredHistory = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayStr = yesterdayDate.toISOString().split('T')[0];

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);

    return state.history.filter((record) => {
      const recDate = new Date(record.checkOutDate || record.checkInDate);

      if (historyFilter === 'today' && record.checkOutDate !== todayStr && record.checkInDate !== todayStr) {
        return false;
      }
      if (historyFilter === 'yesterday' && record.checkOutDate !== yesterdayStr && record.checkInDate !== yesterdayStr) {
        return false;
      }
      if (historyFilter === 'week' && recDate < weekAgo) {
        return false;
      }
      if (historyFilter === 'month' && recDate < monthAgo) {
        return false;
      }

      if (historySearch.trim()) {
        const query = historySearch.toLowerCase();
        const matchesName = record.guestName.toLowerCase().includes(query);
        const matchesPhone = record.phone.toLowerCase().includes(query);
        const matchesPod = record.podName.toLowerCase().includes(query);
        const matchesCity = (record.originCity || '').toLowerCase().includes(query);
        return matchesName || matchesPhone || matchesPod || matchesCity;
      }

      return true;
    });
  }, [state.history, historyFilter, historySearch]);

  // Download Sadar Police Station CSV Report
  const handleDownloadPoliceCsv = () => {
    const headers = [
      'Guest Name',
      'Contact Number',
      'Bunk / Pod Assigned',
      'Members Count',
      'Check-In Date',
      'Check-Out Date',
      'Nights Stayed',
      'Amount Paid (INR)',
      'Origin City',
      'ID Proof Type',
      'Status',
      'Record Timestamp'
    ];

    const rows = filteredHistory.map((rec) => [
      `"${rec.guestName}"`,
      `"${rec.phone}"`,
      `"${rec.podName}"`,
      rec.members,
      `"${rec.checkInDate}"`,
      `"${rec.checkOutDate}"`,
      rec.durationNights,
      rec.amountPaid,
      `"${rec.originCity || 'N/A'}"`,
      `"${rec.idProofType || 'Verified'}"`,
      `"${rec.status}"`,
      `"${rec.timestamp}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `The_Shastis_SadarPS_Register_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Image Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhotoSrc(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim() || !photoSrc.trim()) return;

    const newPhoto: GalleryPhoto = {
      id: `photo-${Date.now()}`,
      title: photoTitle.trim(),
      category: photoCategory,
      caption: photoCaption.trim() || photoTitle.trim(),
      src: photoSrc.trim(),
      alt: photoTitle.trim(),
      spanClass: 'md:col-span-1 md:row-span-1',
      tag: photoTag.trim() || 'Dormitory',
    };

    addPhoto(newPhoto);
    setIsAddPhotoOpen(false);
    setPhotoTitle('');
    setPhotoCaption('');
    setPhotoSrc('');
    setPhotoTag('Dormitory');
  };

  // Handle Password Change
  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMessage(null);

    if (newPassword !== confirmPassword) {
      setPwdMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    const result = changePassword(currPassword, newPassword);
    if (result.success) {
      setPwdMessage({ type: 'success', text: 'Password successfully updated! Saved in system.' });
      setCurrPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPwdMessage({ type: 'error', text: result.error || 'Failed to update password.' });
    }
  };

  const handleSaveAnnouncement = () => {
    updateAnnouncement({
      active: announcementActive,
      message: announcementMsg.trim(),
      type: announcementType,
    });
  };

  return (
    <div className="min-h-screen bg-[#071912] text-[#F7F4EC] flex flex-col font-sans selection:bg-[#C89A3D] selection:text-[#071912]">
      {/* Top Console Navigation */}
      <header className="bg-[#0A241A] border-b border-[#C89A3D]/25 sticky top-0 z-40 px-4 sm:px-8 py-3.5 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#123B2A] border border-[#C89A3D]/40 flex items-center justify-center text-[#C89A3D]">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-base sm:text-lg text-[#F7F4EC]">
                  The Shasti&apos;s
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync
                </span>
              </div>
              <span className="text-[10px] tracking-wider uppercase font-mono text-[#C89A3D]">
                Host Console &bull; Thana Road, Shillong
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onBackToPublic}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-[#F7F4EC] border border-white/10 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span className="hidden sm:inline">View Public Website</span>
            </button>

            <button
              onClick={logout}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-800/40 transition-colors cursor-pointer"
              title="Log out from console"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tabs Navigation */}
      <nav className="bg-[#071912] border-b border-white/10 px-4 sm:px-8 py-2 sticky top-[61px] z-30 overflow-x-auto shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 min-w-max">
          {[
            { id: 'overview' as const, label: '📊 Dashboard Overview', badge: undefined },
            { id: 'inventory' as const, label: `🛏️ Live Bunks (${state.bunks.length} Pods)`, badge: `${stats.availableCount} free` },
            { id: 'history' as const, label: '📜 Guest Ledger & Sadar PS', badge: `${state.history.length}` },
            { id: 'media' as const, label: '🖼️ Gallery Media CMS', badge: `${state.photos.length}` },
            { id: 'visibility' as const, label: '🎛️ Section Visibility (No-Code)', badge: undefined },
            { id: 'broadcast' as const, label: '📢 Mountain Broadcast', badge: state.announcement.active ? 'Active' : undefined },
            { id: 'security' as const, label: '🔒 Password & Security', badge: undefined },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              type="button"
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-150 flex items-center gap-2 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#C89A3D] text-[#071912] font-semibold shadow-md'
                  : 'text-[#F7F4EC]/75 hover:text-[#F7F4EC] hover:bg-white/5'
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    activeTab === tab.id
                      ? 'bg-[#071912]/20 text-[#071912]'
                      : 'bg-white/10 text-[#C89A3D]'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Dashboard Body Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 sm:py-8">
        
        {/* ==================== TAB 0: EXECUTIVE OVERVIEW (DASHBOARD) ==================== */}
        {activeTab === 'overview' && (
          <AdminOverview
            onOpenCheckIn={(podId) => setCheckInPodId(podId)}
            onCheckOut={handleCheckOutWithFarewell}
            onOpenReceipt={openReceiptForGuest}
            onNavigateTab={handleTabChange}
            onOpenAddHistory={() => setIsAddHistoryOpen(true)}
          />
        )}

        {/* ==================== TAB 1: LIVE INVENTORY ==================== */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Live Room Finder Notification Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#0A241A] via-[#123B2A] to-[#0A241A] border border-[#C89A3D]/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#C89A3D]/20 text-[#C89A3D] shrink-0 relative">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] absolute -top-0.5 -right-0.5 animate-ping" />
                  <Radio className="w-5 h-5 text-[#C89A3D]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-mono tracking-wider font-bold text-[#C89A3D]">
                      Live Room Finder Telemetry
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                      Active Now
                    </span>
                  </div>
                  <p className="text-xs text-[#F7F4EC]/90 mt-0.5">
                    {roomFinders.length > 0 
                      ? `${roomFinders[0].device}: ${roomFinders[0].action} (${roomFinders[0].timestamp})`
                      : 'Monitoring visitors looking for rooms on the public website in real-time...'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#F7F4EC]/80 bg-black/30 px-3 py-1.5 rounded-xl border border-white/10 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{roomFinders.length} Activity Signal{roomFinders.length > 1 ? 's' : ''}</span>
              </div>
            </div>

            {/* Top KPI Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-[#0A241A] border border-emerald-500/30 shadow-md">
                <div className="flex items-center justify-between text-xs text-emerald-400 font-mono mb-1">
                  <span>AVAILABLE TODAY</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <div className="text-3xl font-bold font-serif text-[#F7F4EC]">
                  {stats.availableCount} <span className="text-sm font-normal text-white/50">/ {stats.totalBunks}</span>
                </div>
                <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Ready for incoming travelers</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A241A] border border-amber-500/30 shadow-md">
                <div className="flex items-center justify-between text-xs text-amber-400 font-mono mb-1">
                  <span>BOOKED TONIGHT</span>
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                </div>
                <div className="text-3xl font-bold font-serif text-[#F7F4EC]">
                  {stats.bookedCount} <span className="text-sm font-normal text-white/50">/ {stats.totalBunks}</span>
                </div>
                <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Guests currently staying</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A241A] border border-blue-500/30 shadow-md">
                <div className="flex items-center justify-between text-xs text-blue-400 font-mono mb-1">
                  <span>OCCUPANCY RATE</span>
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                </div>
                <div className="text-3xl font-bold font-serif text-[#F7F4EC]">
                  {stats.occupancyPercent}%
                </div>
                <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Reflected on live website</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A241A] border border-[#C89A3D]/30 shadow-md">
                <div className="flex items-center justify-between text-xs text-[#C89A3D] font-mono mb-1">
                  <span>BASE DORM RATE</span>
                  <span className="w-2 h-2 rounded-full bg-[#C89A3D]" />
                </div>
                <div className="text-3xl font-bold font-serif text-[#C89A3D]">
                  ₹{state.pricePerNight} <span className="text-sm font-normal text-white/50">/ nt</span>
                </div>
                <p className="text-[11px] text-[#F7F4EC]/60 mt-1">Police Bazar standard rate</p>
              </div>
            </div>

            {/* Operational Grid Header with Add Pod Template Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F7F4EC]">
                  Live Pods Inventory ({state.bunks.length} Active Bunks)
                </h2>
                <p className="text-xs text-[#F7F4EC]/70">
                  Real actual bunks only. Use &ldquo;+ Add New Pod Template&rdquo; to add Pod 11, Pod 12, or expand capacity anytime without writing code.
                </p>
              </div>

              <button
                onClick={() => {
                  setNewPodName(`Pod ${state.bunks.length + 1 < 10 ? '0' + (state.bunks.length + 1) : state.bunks.length + 1}`);
                  setIsAddPodOpen(true);
                }}
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add New Pod Template</span>
              </button>
            </div>

            {/* Bunk Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {state.bunks.map((bunk) => {
                const isBooked = bunk.status === 'booked';
                const isMaint = bunk.status === 'maintenance';

                return (
                  <div
                    key={bunk.id}
                    className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                      isBooked
                        ? 'bg-amber-950/20 border-amber-500/40 shadow-sm'
                        : isMaint
                        ? 'bg-rose-950/20 border-rose-500/40'
                        : 'bg-[#0A241A] border-emerald-500/30 hover:border-emerald-400/60'
                    }`}
                  >
                    <div>
                      {/* Pod Card Header */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-serif font-bold text-lg text-[#F7F4EC]">
                          {bunk.name}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full font-semibold ${
                              isBooked
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                : isMaint
                                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            }`}
                          >
                            {bunk.status}
                          </span>

                          {state.bunks.length > 1 && (
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete ${bunk.name} from inventory?`)) {
                                  deletePod(bunk.id);
                                }
                              }}
                              type="button"
                              className="p-1 rounded text-white/30 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
                              title={`Delete ${bunk.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="text-[11px] text-[#C89A3D] font-medium mb-3">
                        {bunk.tier} Bunk Pod &bull; {bunk.type}
                      </div>

                      {/* Guest Details If Booked */}
                      {isBooked && bunk.currentGuest ? (
                        <div className="p-2.5 rounded-xl bg-black/30 border border-white/5 space-y-1 text-xs mb-3">
                          <div className="font-semibold text-white truncate flex items-center gap-1.5">
                            <User className="w-3 h-3 text-[#C89A3D]" />
                            <span>{bunk.currentGuest.name}</span>
                          </div>
                          <div className="text-[11px] text-white/70 truncate flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-emerald-400" />
                            <span>{bunk.currentGuest.phone}</span>
                          </div>
                          <div className="text-[10px] text-white/50 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#C89A3D]" />
                            <span>Out: {bunk.currentGuest.checkOut}</span>
                          </div>
                          {bunk.currentGuest.notes && (
                            <div className="text-[10px] text-amber-200/80 italic pt-1 truncate">
                              &ldquo;{bunk.currentGuest.notes}&rdquo;
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="py-5 text-center text-xs text-white/40">
                          Ready for real guest check-in
                        </div>
                      )}
                    </div>

                    {/* Card Action Buttons */}
                    <div className="pt-3 border-t border-white/10 space-y-1.5">
                      {isBooked ? (
                        <div className="space-y-1.5">
                          <button
                            onClick={() => {
                              if (bunk.currentGuest) {
                                openReceiptForGuest({
                                  name: bunk.currentGuest.name,
                                  phone: bunk.currentGuest.phone,
                                  podName: bunk.name,
                                  checkIn: bunk.currentGuest.checkIn,
                                  checkOut: bunk.currentGuest.checkOut,
                                  members: bunk.currentGuest.members || 1,
                                });
                              }
                            }}
                            type="button"
                            className="w-full py-1.5 px-3 rounded-lg bg-[#0F6030] hover:bg-[#0A4723] text-[#F7F4EC] font-semibold text-xs transition-colors shadow flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Receipt className="w-3.5 h-3.5 text-[#25D366]" />
                            <span>Send Receipt (WhatsApp)</span>
                          </button>

                          <button
                            onClick={() => handleCheckOutWithFarewell(bunk)}
                            type="button"
                            className="w-full py-2 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs transition-colors shadow flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Check-Out &amp; Farewell</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setCheckInPodId(bunk.id);
                            setGuestName('');
                            setGuestPhone('+91 ');
                          }}
                          type="button"
                          className="w-full py-2 px-3 rounded-lg bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Check-In Guest</span>
                        </button>
                      )}

                      <div className="grid grid-cols-2 gap-1 text-[10px]">
                        <button
                          onClick={() => setBunkStatus(bunk.id, isBooked ? 'available' : 'booked')}
                          type="button"
                          className="py-1 rounded bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                        >
                          {isBooked ? 'Set Free' : 'Quick Book'}
                        </button>
                        <button
                          onClick={() => setBunkStatus(bunk.id, isMaint ? 'available' : 'maintenance')}
                          type="button"
                          className="py-1 rounded bg-white/5 hover:bg-white/10 text-white/70 cursor-pointer"
                        >
                          {isMaint ? 'Cleaned' : 'Maintenance'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: HISTORICAL GUEST LEDGER ==================== */}
        {activeTab === 'history' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header, Add History Template & Sadar PS Download Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F7F4EC]">
                  Guest Ledger & Historical Archive
                </h2>
                <p className="text-xs text-[#F7F4EC]/70">
                  Inspect who stayed yesterday, last week, or last month. Meets Shillong Sadar Police Station tourist registry reporting requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsAddHistoryOpen(true)}
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer border border-white/10"
                >
                  <FilePlus2 className="w-4 h-4 text-[#C89A3D]" />
                  <span>+ Log Past Stay</span>
                </button>

                <button
                  onClick={handleDownloadPoliceCsv}
                  disabled={filteredHistory.length === 0}
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Sadar PS Register (CSV)</span>
                </button>
              </div>
            </div>

            {/* Timeframe Filter Buttons & Search */}
            <div className="p-4 rounded-2xl bg-[#0A241A] border border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All Time' },
                    { id: 'yesterday', label: 'Yesterday' },
                    { id: 'week', label: 'Last 7 Days (Week)' },
                    { id: 'month', label: 'Last 30 Days (Month)' },
                    { id: 'today', label: 'Today' },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setHistoryFilter(filter.id as typeof historyFilter)}
                      type="button"
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        historyFilter === filter.id
                          ? 'bg-[#C89A3D] text-[#071912] font-semibold'
                          : 'bg-white/5 hover:bg-white/10 text-white/80'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                {/* Search Bar */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                    placeholder="Search guest, phone, pod..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#071912] border border-white/15 text-xs text-white placeholder:text-white/30 focus:border-[#C89A3D]"
                  />
                </div>
              </div>

              {/* Quick Summary Pill for Selected Filter */}
              <div className="flex items-center gap-4 text-xs font-mono text-[#C89A3D] pt-2 border-t border-white/5">
                <span>Total Matches: <strong>{filteredHistory.length}</strong></span>
                <span>
                  Total Guests/Members:{' '}
                  <strong>{filteredHistory.reduce((acc, cur) => acc + (cur.members || 1), 0)}</strong>
                </span>
                <span>
                  Total Revenue:{' '}
                  <strong>₹{filteredHistory.reduce((acc, cur) => acc + (cur.amountPaid || 0), 0).toLocaleString('en-IN')}</strong>
                </span>
              </div>
            </div>

            {/* Historical Records Table */}
            <div className="bg-[#0A241A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#F7F4EC]">
                  <thead className="bg-[#071912] text-[11px] uppercase tracking-wider font-mono text-[#C89A3D] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Guest & Contact</th>
                      <th className="py-3 px-4">Pod Assigned</th>
                      <th className="py-3 px-4">Travelers</th>
                      <th className="py-3 px-4">Check-In</th>
                      <th className="py-3 px-4">Check-Out</th>
                      <th className="py-3 px-4">Nights</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Origin & ID</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredHistory.length === 0 ? (
                      <tr>
                        <td colSpan={10} className="py-12 text-center text-white/40">
                          <p className="font-serif text-sm text-white/60 mb-1">No guest history recorded yet</p>
                          <p className="text-xs text-white/40">
                            Whenever a guest checks out from Live Bunks, or when you click &ldquo;+ Log Past Stay&rdquo;, records will appear here.
                          </p>
                        </td>
                      </tr>
                    ) : (
                      filteredHistory.map((rec) => (
                        <tr key={rec.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-semibold text-white">{rec.guestName}</div>
                            <div className="text-[11px] text-white/50">{rec.phone}</div>
                          </td>
                          <td className="py-3 px-4 font-mono text-[#C89A3D]">{rec.podName}</td>
                          <td className="py-3 px-4">{rec.members} person</td>
                          <td className="py-3 px-4 font-mono">{rec.checkInDate}</td>
                          <td className="py-3 px-4 font-mono">{rec.checkOutDate}</td>
                          <td className="py-3 px-4 font-mono">{rec.durationNights} nt</td>
                          <td className="py-3 px-4 font-mono font-semibold text-emerald-300">
                            ₹{rec.amountPaid}
                          </td>
                          <td className="py-3 px-4 text-white/60">
                            <div>{rec.originCity || 'Traveler'}</div>
                            <div className="text-[10px] text-emerald-400">{rec.idProofType || 'Verified'}</div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                              {rec.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => openReceiptForGuest({
                                  name: rec.guestName,
                                  phone: rec.phone,
                                  podName: rec.podName,
                                  checkIn: rec.checkInDate,
                                  checkOut: rec.checkOutDate,
                                  members: rec.members,
                                  amountPaid: rec.amountPaid,
                                })}
                                type="button"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#0F6030]/30 hover:bg-[#0F6030] text-emerald-300 hover:text-white text-[11px] font-mono transition-colors cursor-pointer border border-emerald-500/30"
                                title="Send or View Official Receipt"
                              >
                                <Receipt className="w-3 h-3 text-[#25D366]" />
                                <span>Receipt</span>
                              </button>

                              <button
                                onClick={() => {
                                  if (window.confirm('Delete this record from history?')) {
                                    deleteHistoricalRecord(rec.id);
                                  }
                                }}
                                type="button"
                                className="p-1 rounded text-white/30 hover:text-rose-400 transition-colors cursor-pointer"
                                title="Delete record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: MEDIA & PHOTO CMS ==================== */}
        {activeTab === 'media' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F7F4EC]">
                  Gallery Photos & Media CMS
                </h2>
                <p className="text-xs text-[#F7F4EC]/70">
                  Add new photos or upload directly from your phone/computer without writing code. Changes show instantly on the website.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={resetPhotos}
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white/70 border border-white/10 transition-colors cursor-pointer"
                  title="Reset to default photoshoot images"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Defaults</span>
                </button>

                <button
                  onClick={() => setIsAddPhotoOpen(true)}
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs tracking-wider uppercase transition-all shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Photo Template</span>
                </button>
              </div>
            </div>

            {/* Photos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.photos.map((photo) => (
                <div
                  key={photo.id}
                  className="group rounded-2xl bg-[#0A241A] border border-white/10 overflow-hidden shadow-lg flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] bg-black/40 overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#071912]/80 backdrop-blur-md text-[10px] font-mono text-[#C89A3D] border border-white/10">
                      {photo.category}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-sm text-[#F7F4EC]">
                        {photo.title}
                      </h3>
                      <p className="text-xs text-[#F7F4EC]/60 mt-1 line-clamp-2 font-light">
                        {photo.caption}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-white/40">{photo.tag}</span>
                      <button
                        onClick={() => deletePhoto(photo.id)}
                        type="button"
                        className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors cursor-pointer"
                        title="Delete photo from website"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: SECTION VISIBILITY ==================== */}
        {activeTab === 'visibility' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F7F4EC]">
                No-Code Section Visibility Toggles
              </h2>
              <p className="text-xs text-[#F7F4EC]/70">
                Turn any section on or off on the live customer website without touching code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: 'curtainSimulator', label: 'Privacy Curtain & Lamp Simulator', desc: 'Interactive draggable blackout curtain and bedside lamp toggle' },
                { key: 'bunkFloorplan', label: '2D Bunk Architectural Floorplan', desc: 'Blueprint schematic of Pods with live availability' },
                { key: 'tripCalculator', label: 'Meghalaya Trip Budget Calculator', desc: 'Interactive nights & tour savings calculator with WhatsApp export' },
                { key: 'amenities', label: 'Curated Amenities & Hot Shower Gauge', desc: 'Live radar, 42°C geyser gauge, and 95 Mbps Wi-Fi pulse' },
                { key: 'transitGuide', label: 'Mountain Transit Guide & Sumo Math', desc: 'Taxi savings breakdown and routes from Guwahati & Cherrapunji' },
                { key: 'walkabilityRadar', label: 'Walkability & Distance Radar', desc: 'Proximity compass to Sadar PS (15s), Sumos, and momo stalls' },
                { key: 'packingChecklist', label: 'Rucksack Packing Checklist', desc: 'Interactive traveler gear checklist with 1-click copy' },
                { key: 'experienceSection', label: 'Shillong Destination Storytelling', desc: 'Meghalaya pine forest, living root bridges, and waterfalls photo story' },
                { key: 'valueComparison', label: 'Honest Hotel Cost Matrix', desc: 'Price comparison: The Shasti’s ₹500 vs Central Hotels ₹2,200+' },
                { key: 'liveBeacon', label: 'Live Booking Activity Toast', desc: 'Bottom-left floating activity toast notification' },
                { key: 'soundscape', label: 'Procedural Pine Rain Soundscape', desc: 'Zero-asset Web Audio mountain rain & breeze synthesizer' },
                { key: 'faqSection', label: 'Searchable FAQ Accordion', desc: 'Direct host answers on check-in, sumos, luggage & locks' },
              ].map((item) => {
                const isVisible = state.sectionVisibility[item.key as keyof typeof state.sectionVisibility];

                return (
                  <div
                    key={item.key}
                    className="p-4 rounded-2xl bg-[#0A241A] border border-white/10 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-serif font-bold text-sm text-[#F7F4EC]">
                        {item.label}
                      </div>
                      <div className="text-xs text-[#F7F4EC]/60 font-light mt-0.5">
                        {item.desc}
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSection(item.key as keyof typeof state.sectionVisibility)}
                      type="button"
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        isVisible ? 'bg-emerald-500' : 'bg-white/20'
                      }`}
                      role="switch"
                      aria-checked={isVisible}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          isVisible ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 5: BROADCAST ANNOUNCEMENT ==================== */}
        {activeTab === 'broadcast' && (
          <div className="space-y-6 max-w-3xl animate-in fade-in duration-200">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F7F4EC]">
                Mountain Broadcast & Live Notice
              </h2>
              <p className="text-xs text-[#F7F4EC]/70">
                Display an instant top banner notice on the customer website for highway fog warnings, midnight check-in announcements, or special deals.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0A241A] border border-white/10 space-y-5">
              {/* Active Toggle */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <div className="text-sm font-semibold text-white">Broadcast Banner Status</div>
                  <div className="text-xs text-white/60">Toggle to immediately show or hide from website header</div>
                </div>
                <button
                  onClick={() => setAnnouncementActive(!announcementActive)}
                  type="button"
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    announcementActive ? 'bg-[#C89A3D]' : 'bg-white/20'
                  }`}
                  role="switch"
                  aria-checked={announcementActive}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out ${
                      announcementActive ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Message Input */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-[#C89A3D] mb-2">
                  Broadcast Message
                </label>
                <textarea
                  rows={3}
                  value={announcementMsg}
                  onChange={(e) => setAnnouncementMsg(e.target.value)}
                  placeholder="e.g. ⚠️ Heavy fog on Guwahati-Shillong Highway: 24/7 staff awake for midnight arrivals."
                  className="w-full p-3 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] text-sm text-white placeholder:text-white/30"
                />
              </div>

              {/* Ready-made Templates */}
              <div>
                <div className="text-xs font-semibold text-[#C89A3D] uppercase tracking-wider mb-2">
                  1-Click Ready Templates
                </div>
                <div className="space-y-2">
                  {[
                    { text: '⚠️ Heavy fog alert on Guwahati-Shillong Highway: On-site staff awake 24/7 for midnight arrivals.' },
                    { text: '🌧️ Monsoon Trekker Haven: High-capacity 42°C geysers running round-the-clock for wet arrivals.' },
                    { text: '🎉 Weekend Backpacker Group Special: 3+ travelers receive priority lower bunks via WhatsApp.' },
                  ].map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setAnnouncementMsg(tpl.text)}
                      className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white/80 border border-white/5 transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span className="truncate">{tpl.text}</span>
                      <span className="text-[10px] text-[#C89A3D] shrink-0 font-mono ml-2">Use Template</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-[#C89A3D] mb-2">
                  Notice Type
                </label>
                <div className="flex gap-2">
                  {(['info', 'urgent', 'offer'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setAnnouncementType(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        announcementType === t
                          ? 'bg-[#C89A3D] text-[#071912]'
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSaveAnnouncement}
                type="button"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors shadow-md cursor-pointer"
              >
                Save & Broadcast to Live Website
              </button>
            </div>
          </div>
        )}

        {/* ==================== TAB 6: SECURITY & PASSWORD ==================== */}
        {activeTab === 'security' && (
          <div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#F7F4EC]">
                Host Password & Console Security
              </h2>
              <p className="text-xs text-[#F7F4EC]/70">
                Change your admin password or reset console state. Verified Gmail is permanently locked to your official account.
              </p>
            </div>

            {/* Change Password Card */}
            <div className="p-6 rounded-2xl bg-[#0A241A] border border-white/10 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <div className="w-8 h-8 rounded-lg bg-[#123B2A] text-[#C89A3D] flex items-center justify-center">
                  <KeyRound className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Change Host Password</div>
                  <div className="text-xs text-white/60">
                    Host Gmail: <strong className="text-[#C89A3D]">{state.credentials.email}</strong>
                  </div>
                </div>
              </div>

              {pwdMessage && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                    pwdMessage.type === 'success'
                      ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/60 border border-rose-500/40 text-rose-200'
                  }`}
                >
                  {pwdMessage.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <span>{pwdMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleChangePasswordSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-mono text-[#C89A3D] mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currPassword}
                    onChange={(e) => setCurrPassword(e.target.value)}
                    placeholder="Enter current password (default: dormitory56)"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-mono text-[#C89A3D] mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password (min 5 characters)"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-mono text-[#C89A3D] mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#071912] border border-white/15 focus:border-[#C89A3D] text-sm text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs tracking-wider uppercase transition-colors shadow-md cursor-pointer"
                >
                  Update & Save New Password
                </button>
              </form>
            </div>

            {/* Base Price Setting */}
            <div className="p-6 rounded-2xl bg-[#0A241A] border border-white/10 space-y-3">
              <div className="text-sm font-semibold text-white">Base Dormitory Rate (INR)</div>
              <div className="text-xs text-white/60">Adjust standard rate per night across all booking engines.</div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={tempPrice}
                  onChange={(e) => setTempPrice(Number(e.target.value))}
                  className="w-32 px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white font-mono"
                />
                <button
                  onClick={() => updatePricePerNight(tempPrice)}
                  type="button"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Update Rate
                </button>
              </div>
            </div>

            {/* Reset Defaults */}
            <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-rose-200">Reset Console to Verified Defaults</div>
                <div className="text-xs text-rose-300/70">Restores original verified 10 bunks, clean state, and password (dormitory56).</div>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('Reset all dormitory data and restore verified defaults?')) {
                    resetToDefaults();
                    alert('Restored clean default state.');
                  }
                }}
                type="button"
                className="px-3.5 py-2 rounded-xl bg-rose-800/80 hover:bg-rose-700 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Reset Defaults
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ==================== ADD NEW POD MODAL ==================== */}
      {isAddPodOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#0A241A] border border-[#C89A3D]/40 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#123B2A] text-[#C89A3D] flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="font-serif font-bold text-lg text-white">
                  Add New Bunk Pod Template
                </h3>
              </div>
              <button
                onClick={() => setIsAddPodOpen(false)}
                type="button"
                className="text-white/60 hover:text-white text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleAddPodSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Pod Identifier / Name
                </label>
                <input
                  type="text"
                  required
                  value={newPodName}
                  onChange={(e) => setNewPodName(e.target.value)}
                  placeholder="e.g. Pod 11, Deluxe Pod A"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Bunk Tier / Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Lower', 'Upper'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => {
                        setNewPodTier(tier);
                        setNewPodType(tier === 'Lower' ? 'Lower Bunk & Direct Luggage Bay' : 'Upper Bunk Sanctuary');
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer border ${
                        newPodTier === tier
                          ? 'bg-[#C89A3D] text-[#071912] border-[#C89A3D]'
                          : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {tier} Bunk
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Pod Description / Perks
                </label>
                <input
                  type="text"
                  value={newPodType}
                  onChange={(e) => setNewPodType(e.target.value)}
                  placeholder="e.g. Lower Bunk & Direct Luggage Bay"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/70">
                New pod will immediately be added to live inventory with status <strong className="text-emerald-400">Available</strong>.
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-md"
              >
                Create Pod &amp; Add to Inventory
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== LOG PAST STAY MODAL ==================== */}
      {isAddHistoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#0A241A] border border-[#C89A3D]/40 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#123B2A] text-[#C89A3D] flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <h3 className="font-serif font-bold text-lg text-white">
                  Log Past Stay Template
                </h3>
              </div>
              <button
                onClick={() => setIsAddHistoryOpen(false)}
                type="button"
                className="text-white/60 hover:text-white text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleAddHistorySubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Guest Full Name
                </label>
                <input
                  type="text"
                  required
                  value={histGuestName}
                  onChange={(e) => setHistGuestName(e.target.value)}
                  placeholder="e.g. Subhashish Roy"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={histPhone}
                  onChange={(e) => setHistPhone(e.target.value)}
                  placeholder="+91 99573 XXXXX"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Pod Stayed
                  </label>
                  <select
                    value={histPodName}
                    onChange={(e) => setHistPodName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  >
                    {state.bunks.map((b) => (
                      <option key={b.id} value={`${b.name} (${b.tier})`}>
                        {b.name} ({b.tier})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Travelers Count
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={histMembers}
                    onChange={(e) => setHistMembers(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={histCheckIn}
                    onChange={(e) => setHistCheckIn(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={histCheckOut}
                    onChange={(e) => setHistCheckOut(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Nights Stayed
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={histNights}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      setHistNights(n);
                      setHistAmount(n * histMembers * state.pricePerNight);
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Amount Paid (INR)
                  </label>
                  <input
                    type="number"
                    value={histAmount}
                    onChange={(e) => setHistAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Origin City
                  </label>
                  <input
                    type="text"
                    value={histCity}
                    onChange={(e) => setHistCity(e.target.value)}
                    placeholder="e.g. Guwahati, Kolkata"
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    ID Proof
                  </label>
                  <select
                    value={histIdType}
                    onChange={(e) => setHistIdType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  >
                    <option value="Aadhaar Verified">Aadhaar Verified</option>
                    <option value="Passport Verified">Passport Verified</option>
                    <option value="Driving License">Driving License</option>
                    <option value="Voter ID">Voter ID</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-md"
              >
                Save to Guest Archive
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== CHECK-IN MODAL ==================== */}
      {checkInPodId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#0A241A] border border-[#C89A3D]/40 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <div className="font-serif font-bold text-lg text-white">
                Check-In Guest &bull; Pod {checkInPodId < 10 ? `0${checkInPodId}` : checkInPodId}
              </div>
              <button
                onClick={() => setCheckInPodId(null)}
                type="button"
                className="text-white/60 hover:text-white text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCheckInSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Guest Full Name
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Vikramaditya Sen"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 99573 XXXXX"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Travelers / Members Count
                </label>
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={guestMembers}
                  onChange={(e) => setGuestMembers(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Notes (Optional)
                </label>
                <input
                  type="text"
                  value={guestNotes}
                  onChange={(e) => setGuestNotes(e.target.value)}
                  placeholder="e.g. Arriving late from Guwahati sumo"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-md"
              >
                Confirm Check-In & Mark Booked
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== ADD PHOTO MODAL ==================== */}
      {isAddPhotoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#0A241A] border border-[#C89A3D]/40 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <div className="font-serif font-bold text-lg text-white">
                Add Photo Template
              </div>
              <button
                onClick={() => setIsAddPhotoOpen(false)}
                type="button"
                className="text-white/60 hover:text-white text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleAddPhotoSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Photo Title
                </label>
                <input
                  type="text"
                  required
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="e.g. Upper Bunk Cozy Linens"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Category
                </label>
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as GalleryPhoto['category'])}
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                >
                  <option value="Bunks & Privacy">Bunks & Privacy</option>
                  <option value="Dormitory">Dormitory</option>
                  <option value="Shillong Experience">Shillong Experience</option>
                  <option value="Comforts">Comforts</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Upload Photo File (Device / Phone)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full text-xs text-white/70 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#123B2A] file:text-[#C89A3D] hover:file:bg-[#123B2A]/80"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Or Image Web URL
                </label>
                <input
                  type="url"
                  value={photoSrc}
                  onChange={(e) => setPhotoSrc(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                />
              </div>

              {photoSrc && (
                <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black/40">
                  <img src={photoSrc} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#C89A3D] mb-1">
                  Caption / Description
                </label>
                <input
                  type="text"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Short description of the photo"
                  className="w-full px-3 py-2 rounded-xl bg-[#071912] border border-white/15 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3 rounded-xl bg-[#C89A3D] hover:bg-[#D8AA4D] text-[#071912] font-semibold text-xs tracking-wider uppercase transition-colors shadow-md cursor-pointer"
              >
                Add Photo to Live Website
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Departure / Farewell Message Modal */}
      {departureGuest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0A241A] text-[#F7F4EC] rounded-2xl p-6 max-w-md w-full border border-[#C89A3D]/40 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#C89A3D]/20 text-[#C89A3D] text-base">
                  👋
                </span>
                <h3 className="font-serif text-lg font-bold text-[#F7F4EC]">
                  Guest Checked Out!
                </h3>
              </div>
              <button
                onClick={() => setDepartureGuest(null)}
                type="button"
                className="text-white/60 hover:text-white p-1 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#F7F4EC]/80 leading-relaxed">
              <strong>{departureGuest.name}</strong> has been checked out from <strong>{departureGuest.podName}</strong> and archived into the Guest Ledger. Would you like to send a warm Shillong departure &amp; farewell thank-you message to their WhatsApp?
            </p>

            <div className="p-3 rounded-xl bg-black/30 border border-white/10 text-xs font-mono text-emerald-300">
              Target WhatsApp: {departureGuest.phone}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <a
                href={`https://wa.me/91${departureGuest.phone.replace(/[\s\-()+]/g, '').replace(/^91/, '')}?text=${encodeURIComponent(
                  `🏔️ *THE SHASTI'S DORMITORY — THANK YOU FOR STAYING WITH US!*
📍 Thana Road, Near Sadar Police Station, Police Bazar, Shillong 793001
📞 Host: +91 99573 94551

Dear ${departureGuest.name},
Khublei Shibun (Thank you very much) for staying with us at The Shasti's Dormitory, Police Bazar! We hope you enjoyed your rest in ${departureGuest.podName} and our 42°C hot geysers.

May your journey across Meghalaya's hills, pine trails, and waterfalls be wonderful and safe. Whenever you return to Shillong, our sanctuary will always be ready for you.

Safe travels and Khublei! 🌲✨
The Shasti's Team`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDepartureGuest(null)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0F6030] hover:bg-[#0A4723] text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow text-center"
              >
                <span>Send Farewell on WhatsApp 👋</span>
              </a>

              <button
                type="button"
                onClick={() => setDepartureGuest(null)}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
              >
                Skip / Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Receipt Modal (Admin View) */}
      <ReceiptModal
        receipt={selectedReceipt}
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
        isAdminView={true}
      />
    </div>
  );
};
