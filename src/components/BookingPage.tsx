import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Phone, 
  MessageSquare, 
  Globe, 
  Receipt, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ArrowUpRight, 
  AlertCircle, 
  Bed, 
  Zap, 
  Droplets, 
  Clock 
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { useDorm } from '../context/useDorm';
import { ReceiptModal } from './ReceiptModal';
import type { BookingReceipt } from '../types/dorm';

interface BookingPageProps {
  onBack: () => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({ onBack }) => {
  const { state, bookViaWebsite, broadcastRoomSearch, stats } = useDorm();

  const getTodayString = () => new Date().toISOString().split('T')[0];
  const getTomorrowString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const getWeekendDates = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysUntilFriday = (5 - dayOfWeek + 7) % 7 || 7;
    const friday = new Date(today);
    friday.setDate(today.getDate() + daysUntilFriday);
    const sunday = new Date(friday);
    sunday.setDate(friday.getDate() + 2);
    return {
      checkIn: friday.toISOString().split('T')[0],
      checkOut: sunday.toISOString().split('T')[0],
    };
  };

  const [bookingMode, setBookingMode] = useState<'website' | 'whatsapp'>('website');
  const [activeReceipt, setActiveReceipt] = useState<BookingReceipt | null>(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState(getTodayString);
  const [checkOutDate, setCheckOutDate] = useState(getTomorrowString);
  const [guests, setGuests] = useState(1);
  const [bunkPreference, setBunkPreference] = useState<'lower' | 'upper' | 'any'>('any');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Broadcast search to host console
  useEffect(() => {
    broadcastRoomSearch({
      action: `Dedicated Page: Searching ${guests} bed(s) · ${checkInDate}`,
      guests,
      checkIn: checkInDate,
      checkOut: checkOutDate,
    });
  }, [guests, checkInDate, checkOutDate, broadcastRoomSearch]);

  const calculateNights = (): number => {
    if (!checkInDate || !checkOutDate) return 1;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const currentRate = state.pricePerNight || 500;
  const estimatedTotal = nights * guests * currentRate;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');
    const isIndianPhone = /^(?:91)?[6-9]\d{9}$/.test(cleanedPhone);
    if (!phone.trim()) {
      newErrors.phone = 'Please enter your WhatsApp mobile number.';
    } else if (!isIndianPhone) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }

    if (!checkInDate) {
      newErrors.checkInDate = 'Please select check-in date.';
    }
    if (!checkOutDate) {
      newErrors.checkOutDate = 'Please select check-out date.';
    } else if (checkInDate && checkOutDate <= checkInDate) {
      newErrors.checkOutDate = 'Check-out date must be after check-in date.';
    }

    if (!guests || guests < 1 || guests > 10) {
      newErrors.guests = 'Please select between 1 and 10 guests.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const applyPreset = (preset: 'tonight' | 'tomorrow' | 'weekend') => {
    if (preset === 'tonight') {
      setCheckInDate(getTodayString());
      setCheckOutDate(getTomorrowString());
    } else if (preset === 'tomorrow') {
      const tom = new Date();
      tom.setDate(tom.getDate() + 1);
      const after = new Date(tom);
      after.setDate(tom.getDate() + 1);
      setCheckInDate(tom.toISOString().split('T')[0]);
      setCheckOutDate(after.toISOString().split('T')[0]);
    } else if (preset === 'weekend') {
      const { checkIn, checkOut } = getWeekendDates();
      setCheckInDate(checkIn);
      setCheckOutDate(checkOut);
    }
    setErrors({});
  };

  const buildWhatsAppMessage = () => {
    const prefText = bunkPreference === 'lower' 
      ? 'Lower Bunk (Easy In/Out)' 
      : bunkPreference === 'upper' 
      ? 'Upper Bunk (Top Sanctuary)' 
      : 'Flexible / Any Bunk';

    const lines = [
      "Hello The Shasti's Dormitory 👋",
      "",
      "I would like to reserve a stay at your dormitory.",
      "",
      `Guest Name: ${fullName.trim() || '[Your Name]'}`,
      `WhatsApp Phone: ${phone.trim() || '[Your Phone]'}`,
      `Check-in Date: ${checkInDate} (Anytime Check-in)`,
      `Check-out Date: ${checkOutDate} (11:00 AM)`,
      `Duration: ${nights} Night(s)`,
      `Number of Bunks: ${guests} Pod(s)`,
      `Bunk Preference: ${prefText}`,
      `Total Estimated: ₹${estimatedTotal.toLocaleString('en-IN')} (₹${currentRate}/night flat)`,
    ];

    if (message.trim()) {
      lines.push("");
      lines.push("Special Notes:");
      lines.push(message.trim());
    }

    lines.push("");
    lines.push("Please confirm my reservation. Khublei!");
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    if (!validate()) return;

    if (bookingMode === 'website') {
      const res = bookViaWebsite({
        guestName: fullName,
        phone,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        members: guests,
        bunkPreference,
        notes: message,
      });

      if (res.success && res.receipt) {
        setActiveReceipt(res.receipt);
        setShowReceiptModal(true);
      } else {
        setBookingError(res.error || 'All bunks are reserved for tonight. Please contact our host directly on WhatsApp.');
      }
    } else {
      const text = buildWhatsAppMessage();
      const url = `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#1C2923] flex flex-col font-sans selection:bg-[#123B2A] selection:text-[#F7F4EC]">
      
      {/* Top Focused Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0A241A] text-[#F7F4EC] border-b border-[#C89A3D]/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <button
            onClick={onBack}
            type="button"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-[#F7F4EC] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#C89A3D]" />
            <span>Return to Public Website</span>
          </button>

          <div className="text-center hidden sm:block">
            <div className="font-serif font-bold text-base text-[#F7F4EC]">
              {BUSINESS_INFO.brand}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#C89A3D]">
              Direct Reservation Desk &bull; Police Bazar
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="text-xs font-mono text-[#F7F4EC]/90">
              <strong className="text-[#C89A3D]">{stats.availableCount}</strong> / {stats.totalBunks} Bunks Free Tonight
            </span>
          </div>

        </div>
      </header>

      {/* Main Reservation Container */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Step Progress Tracker */}
        <div className="mb-8">
          <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#ECE7DA] border border-[#123B2A]/15 text-center text-xs font-semibold">
            <div className="py-2 px-3 rounded-xl bg-[#123B2A] text-[#F7F4EC] shadow-sm flex items-center justify-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span className="hidden sm:inline">1. Select Dates</span>
              <span className="sm:hidden">1. Dates</span>
            </div>
            <div className="py-2 px-3 rounded-xl bg-[#123B2A] text-[#F7F4EC] shadow-sm flex items-center justify-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span className="hidden sm:inline">2. Guest Details</span>
              <span className="sm:hidden">2. Details</span>
            </div>
            <div className="py-2 px-3 rounded-xl bg-[#C89A3D] text-[#071912] shadow-sm flex items-center justify-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-[#071912]" />
              <span className="hidden sm:inline">3. Verified Receipt</span>
              <span className="sm:hidden">3. Receipt</span>
            </div>
          </div>
        </div>

        {/* Welcome Callout Banner */}
        <div className="mb-8 p-5 rounded-2xl bg-[#0A241A] text-[#F7F4EC] border border-[#C89A3D]/40 shadow-xl flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-[#C89A3D]/20 text-[#C89A3D] shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C89A3D] font-bold">
              Khublei Shibun &bull; Clear Booking Process
            </div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#F7F4EC] mt-0.5">
              Book Your Curtained Bunk Sanctuary
            </h1>
            <p className="text-xs text-[#F7F4EC]/80 mt-1 leading-relaxed">
              No confusion, no hidden charges. Flat ₹{currentRate}/night flat rate. Your reservation automatically logs into the Sadar Police Station tourist registry and generates an official printable folio receipt immediately upon submission.
            </p>
          </div>
        </div>

        {/* Form & Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Reservation Form (Left 7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#123B2A]/15 shadow-xl space-y-6">
            
            {/* Dual Mode Switcher */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-2">
                Choose Booking Method
              </label>
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#ECE7DA] rounded-xl border border-[#123B2A]/15">
                <button
                  type="button"
                  onClick={() => setBookingMode('website')}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    bookingMode === 'website'
                      ? 'bg-[#123B2A] text-[#F7F4EC] shadow-md ring-2 ring-[#C89A3D]'
                      : 'text-[#4F5E56] hover:text-[#123B2A]'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Instant Web Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBookingMode('whatsapp')}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    bookingMode === 'whatsapp'
                      ? 'bg-[#0F6030] text-[#F7F4EC] shadow-md ring-2 ring-[#25D366]'
                      : 'text-[#4F5E56] hover:text-[#0F6030]'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp Concierge</span>
                </button>
              </div>
            </div>

            {/* Quick Presets */}
            <div>
              <span className="text-xs text-[#4F5E56] font-medium mr-2">Quick Dates:</span>
              <div className="inline-flex flex-wrap gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => applyPreset('tonight')}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7DA] text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-colors cursor-pointer"
                >
                  Tonight (1 Nt)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('tomorrow')}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7DA] text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-colors cursor-pointer"
                >
                  Tomorrow (1 Nt)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('weekend')}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7DA] text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-colors cursor-pointer"
                >
                  Weekend (Fri–Sun)
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              
              {/* Check-In and Check-Out Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bp-checkIn" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1">
                    Check-in Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    id="bp-checkIn"
                    min={getTodayString()}
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#123B2A]/20 bg-[#F7F4EC]/40 text-xs text-[#1C2923] focus:border-[#123B2A] focus:outline-none"
                  />
                  {errors.checkInDate && <p className="text-[11px] text-red-600 mt-1">{errors.checkInDate}</p>}
                </div>

                <div>
                  <label htmlFor="bp-checkOut" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1">
                    Check-out Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="date"
                    id="bp-checkOut"
                    min={checkInDate || getTodayString()}
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#123B2A]/20 bg-[#F7F4EC]/40 text-xs text-[#1C2923] focus:border-[#123B2A] focus:outline-none"
                  />
                  {errors.checkOutDate && <p className="text-[11px] text-red-600 mt-1">{errors.checkOutDate}</p>}
                </div>
              </div>

              {/* Number of Guests */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923]">
                    Number of Guests / Bunk Beds <span className="text-red-600">*</span>
                  </label>
                  <span className="text-xs font-bold text-[#C89A3D]">
                    {guests} {guests === 1 ? 'Bunk Bed' : 'Bunk Beds'}
                  </span>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setGuests(num)}
                      className={`h-10 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer ${
                        guests === num
                          ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] ring-2 ring-[#C89A3D]'
                          : num <= guests
                          ? 'bg-[#123B2A]/10 text-[#123B2A] border-[#123B2A]/20'
                          : 'bg-[#F7F4EC]/60 text-[#4F5E56] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bunk Tier Preference */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                  Bunk Tier Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'lower', title: 'Lower Bunk', desc: 'Easy floor & luggage access' },
                    { id: 'upper', title: 'Upper Bunk', desc: 'Top view privacy sanctuary' },
                    { id: 'any', title: 'Any Bunk', desc: 'Flexible allocation' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setBunkPreference(p.id as 'lower' | 'upper' | 'any')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        bunkPreference === p.id
                          ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-xs'
                          : 'bg-[#F7F4EC]/40 text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                      }`}
                    >
                      <div className="text-xs font-bold">{p.title}</div>
                      <div className={`text-[10px] ${bunkPreference === p.id ? 'text-[#F7F4EC]/75' : 'text-[#4F5E56]'}`}>
                        {p.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Full Name */}
              <div>
                <label htmlFor="bp-name" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1">
                  Traveler Full Name <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#4F5E56]" />
                  <input
                    type="text"
                    id="bp-name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({ ...errors, fullName: '' });
                    }}
                    placeholder="e.g. Priyanshu Sharma"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-[#123B2A]/20 bg-[#F7F4EC]/40 text-xs text-[#1C2923] focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
              </div>

              {/* WhatsApp Mobile Number */}
              <div>
                <label htmlFor="bp-phone" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1">
                  WhatsApp Mobile Number <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#4F5E56]" />
                  <input
                    type="tel"
                    id="bp-phone"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    placeholder="e.g. 9876543210"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-[#123B2A]/20 bg-[#F7F4EC]/40 text-xs text-[#1C2923] focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <p className="text-[10px] text-[#4F5E56] mt-0.5">Your official PDF receipt will be dispatched to this number.</p>
                {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
              </div>

              {/* Special Requests / Notes */}
              <div>
                <label htmlFor="bp-msg" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1">
                  Special Notes / Arrival Time <span className="text-[#4F5E56] text-[10px] lowercase">(optional)</span>
                </label>
                <textarea
                  id="bp-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Arriving on late night sumo from Guwahati, parking needed..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#123B2A]/20 bg-[#F7F4EC]/40 text-xs text-[#1C2923] focus:border-[#123B2A] focus:outline-none resize-none"
                />
              </div>

              {bookingError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{bookingError}</span>
                </div>
              )}

              {/* Submit Action */}
              <div className="pt-2">
                {bookingMode === 'website' ? (
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#123B2A] hover:bg-[#0A241A] text-[#F7F4EC] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl cursor-pointer"
                  >
                    <Receipt className="w-4 h-4 text-[#C89A3D]" />
                    <span>Confirm Web Booking &amp; Generate Instant Receipt</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#0F6030] hover:bg-[#0A4723] text-white text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>Reserve via WhatsApp Directly</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Active Receipt Alert If Completed */}
              {activeReceipt && (
                <div className="p-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-between gap-3 text-xs text-[#0F6030]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-[#0F6030]" />
                    <div>
                      <div className="font-bold text-[#0A241A]">Booking Confirmed! Folio: {activeReceipt.receiptNumber}</div>
                      <div className="text-[11px] text-[#4F5E56]">Official 1-page tourist receipt is ready.</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReceiptModal(true)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#123B2A] text-[#F7F4EC] font-semibold text-xs hover:bg-[#0A241A] transition-colors cursor-pointer shrink-0"
                  >
                    View Receipt 🧾
                  </button>
                </div>
              )}

            </form>
          </div>

          {/* Right Column: Live Stay Summary & Guarantees (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Pricing Summary */}
            <div className="bg-[#0A241A] text-[#F7F4EC] rounded-2xl p-6 sm:p-7 border border-[#C89A3D]/40 shadow-xl space-y-4">
              <div className="text-[10px] uppercase font-mono tracking-widest text-[#C89A3D] font-bold">
                Live Pricing Breakdown
              </div>

              <div className="font-serif text-2xl font-bold text-[#F7F4EC]">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-[#F7F4EC]/70">
                Pay upon check-in &bull; Zero cancellation fee
              </div>

              <div className="space-y-2.5 py-4 border-y border-[#F7F4EC]/15 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#F7F4EC]/70">Bunk Rate:</span>
                  <span className="font-mono font-bold text-[#C89A3D]">₹{currentRate} / night</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F7F4EC]/70">Duration:</span>
                  <span className="font-bold">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F7F4EC]/70">Bunks Reserved:</span>
                  <span className="font-bold">{guests} {guests === 1 ? 'Pod' : 'Pods'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F7F4EC]/70">Taxes &amp; Extra Surcharges:</span>
                  <span className="font-mono text-[#25D366] font-bold">₹0.00 (Zero Hidden Fees)</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-[#F7F4EC]/70 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Verified Sadar Police Station tourist accommodation</span>
              </div>
            </div>

            {/* Essential Amenities Callout */}
            <div className="bg-white rounded-2xl p-6 border border-[#123B2A]/15 shadow-md space-y-3.5 text-xs">
              <div className="font-bold text-sm text-[#0A241A] flex items-center gap-2">
                <Bed className="w-4 h-4 text-[#C89A3D]" />
                <span>Included with Every Bunk</span>
              </div>

              <div className="space-y-2 text-[#4F5E56]">
                <div className="flex items-center gap-2">
                  <Droplets className="w-3.5 h-3.5 text-[#0F6030]" />
                  <span>42&deg;C Steaming Hot Water Geysers (24/7)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#C89A3D]" />
                  <span>Bedside Electrical Socket &amp; Reading Lamp</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#123B2A]" />
                  <span>24/7 Front Desk &bull; Late Night Check-in Welcome</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F6030]" />
                  <span>Under-bed Luggage Provision</span>
                </div>
              </div>
            </div>

            {/* Direct Host Connect */}
            <div className="p-4 rounded-xl bg-[#ECE7DA] border border-[#123B2A]/15 text-xs flex items-center justify-between">
              <div>
                <div className="font-bold text-[#0A241A]">Questions before booking?</div>
                <div className="text-[11px] text-[#4F5E56]">Call or WhatsApp host directly</div>
              </div>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-3 py-1.5 rounded-lg bg-[#123B2A] text-[#F7F4EC] font-semibold text-xs hover:bg-[#0A241A] transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>

          </div>

        </div>

      </main>

      {/* Official 1-Page Printable Receipt Modal */}
      <ReceiptModal
        receipt={activeReceipt}
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
      />

    </div>
  );
};
