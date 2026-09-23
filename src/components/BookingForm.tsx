import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Calendar, 
  User, 
  Phone, 
  AlertCircle, 
  ArrowUpRight, 
  CheckCircle2, 
  QrCode, 
  Copy, 
  Check,
  Globe,
  Receipt,
  Sparkles,
  X
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import type { BookingFormData } from '../types';
import { useDorm } from '../context/useDorm';
import { ReceiptModal } from './ReceiptModal';
import type { BookingReceipt } from '../types/dorm';

export const BookingForm: React.FC = () => {
  const { state, bookViaWebsite, broadcastRoomSearch } = useDorm();

  // Helper to get today string formatted YYYY-MM-DD
  const getTodayString = () => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  };

  // Helper to get tomorrow string
  const getTomorrowString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  // Helper to get next weekend dates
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
  const [showWelcome, setShowWelcome] = useState(true);

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    checkInDate: getTodayString(),
    checkOutDate: getTomorrowString(),
    guests: 1,
    message: '',
  });

  const [bunkPreference, setBunkPreference] = useState<'lower' | 'upper' | 'any'>('any');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showQrCode, setShowQrCode] = useState(true);
  const [isCopied, setIsCopied] = useState(false);

  // Broadcast visitor room searches to host console
  useEffect(() => {
    broadcastRoomSearch({
      action: `Searching ${formData.guests} bed(s) · ${formData.checkInDate}`,
      guests: formData.guests,
      checkIn: formData.checkInDate,
      checkOut: formData.checkOutDate,
    });
  }, [formData.guests, formData.checkInDate, formData.checkOutDate, broadcastRoomSearch]);

  // Validate form
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = formData.phone.replace(/[\s\-()+]/g, '');
    const isIndianPhone = /^(?:91)?[6-9]\d{9}$/.test(cleanedPhone);
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!isIndianPhone) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }

    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Please select a check-in date.';
    }

    if (!formData.checkOutDate) {
      newErrors.checkOutDate = 'Please select a check-out date.';
    } else if (formData.checkInDate && formData.checkOutDate <= formData.checkInDate) {
      newErrors.checkOutDate = 'Check-out date must be after check-in date.';
    }

    if (!formData.guests || formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = 'Please select between 1 and 10 guests.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calculate nights
  const calculateNights = (): number => {
    if (!formData.checkInDate || !formData.checkOutDate) return 1;
    const start = new Date(formData.checkInDate);
    const end = new Date(formData.checkOutDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const estimatedTotal = nights * formData.guests * BUSINESS_INFO.pricePerNight;

  // Build enhanced message text
  const buildMessageString = () => {
    const prefText = bunkPreference === 'lower'
      ? 'Lower Bunk (Easy In/Out)'
      : bunkPreference === 'upper'
      ? 'Upper Bunk (Top Sanctuary)'
      : 'No specific preference';

    const lines = [
      "Hello The Shasti's Dormitory 👋",
      "",
      "I'd like to request a booking.",
      "",
      `Name: ${formData.fullName.trim() || '[Your Name]'}`,
      `Phone: ${formData.phone.trim() || '[Your Phone]'}`,
      `Check-in: ${formData.checkInDate}`,
      `Check-out: ${formData.checkOutDate}`,
      `Guests: ${formData.guests}`,
      `Bunk Preference: ${prefText}`,
    ];

    if (formData.message && formData.message.trim().length > 0) {
      lines.push("");
      lines.push("Additional message:");
      lines.push(formData.message.trim());
    }

    lines.push("");
    lines.push("Please confirm availability.");
    return lines.join('\n');
  };

  const messageText = buildMessageString();
  const currentWhatsAppUrl = `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(messageText)}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(currentWhatsAppUrl)}&color=0A241A`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    if (!validate()) return;

    if (bookingMode === 'website') {
      const res = bookViaWebsite({
        guestName: formData.fullName,
        phone: formData.phone,
        checkIn: formData.checkInDate,
        checkOut: formData.checkOutDate,
        members: formData.guests,
        bunkPreference,
        notes: formData.message,
      });

      if (res.success && res.receipt) {
        setActiveReceipt(res.receipt);
        setShowReceiptModal(true);
        setIsSubmitted(true);
      } else {
        setBookingError(res.error || 'All bunks are currently reserved for tonight. Please contact our host directly on WhatsApp.');
      }
    } else {
      setIsSubmitted(true);
      window.open(currentWhatsAppUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const applyPreset = (preset: 'tonight' | 'tomorrow' | 'weekend') => {
    if (preset === 'tonight') {
      setFormData({
        ...formData,
        checkInDate: getTodayString(),
        checkOutDate: getTomorrowString(),
      });
    } else if (preset === 'tomorrow') {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dayAfter = new Date(tomorrow);
      dayAfter.setDate(tomorrow.getDate() + 1);
      setFormData({
        ...formData,
        checkInDate: tomorrow.toISOString().split('T')[0],
        checkOutDate: dayAfter.toISOString().split('T')[0],
      });
    } else if (preset === 'weekend') {
      const { checkIn, checkOut } = getWeekendDates();
      setFormData({
        ...formData,
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });
    }
    setErrors({});
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-[#ECE7DA]/80 relative" aria-label="Reservation & Booking Section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89A3D]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#123B2A]">
              Dual Booking Engine &bull; Instant Web &bull; WhatsApp
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#0A241A] leading-[1.12]">
            Reserve your stay <br className="hidden sm:inline" />
            <span className="italic font-light">with instant receipt.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4F5E56] mt-3 max-w-xl mx-auto font-normal leading-relaxed">
            Choose direct instant web booking to generate your verified tourist receipt immediately, or connect 1-on-1 with our host on WhatsApp. Flat ₹{state.pricePerNight || 500}/night.
          </p>

          {/* Quick link to standalone dedicated page */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#123B2A]/5 border border-[#123B2A]/15 text-xs text-[#123B2A]">
            <span>Prefer a clean, dedicated booking flow?</span>
            <a href="#/book" className="font-bold text-[#C89A3D] hover:underline inline-flex items-center gap-1">
              Open Dedicated Booking Page <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick Date Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs text-[#4F5E56] font-medium mr-1">Quick Presets:</span>
            <button
              type="button"
              onClick={() => applyPreset('tonight')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F7F4EC] text-[#123B2A] border border-[#123B2A]/20 hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-all duration-150 shadow-xs cursor-pointer"
            >
              Tonight (1 Night)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('tomorrow')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F7F4EC] text-[#123B2A] border border-[#123B2A]/20 hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-all duration-150 shadow-xs cursor-pointer"
            >
              Tomorrow (1 Night)
            </button>
            <button
              type="button"
              onClick={() => applyPreset('weekend')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F7F4EC] text-[#123B2A] border border-[#123B2A]/20 hover:bg-[#123B2A] hover:text-[#F7F4EC] transition-all duration-150 shadow-xs cursor-pointer"
            >
              This Weekend (Fri–Sun)
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Booking Form (Left / Main) */}
            <div className="lg:col-span-7 bg-[#F7F4EC] rounded-2xl p-6 sm:p-8 border border-[#123B2A]/15 shadow-xl">
              
              {/* Warm Welcome Message Banner */}
              {showWelcome && (
                <div className="mb-6 p-4 rounded-xl bg-[#0A241A] text-[#F7F4EC] border border-[#C89A3D]/40 shadow-md relative">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-[#C89A3D]/20 text-[#C89A3D] shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="pr-6">
                      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C89A3D] font-bold">
                        Khublei Shibun &bull; Welcome to Shillong
                      </div>
                      <h3 className="font-serif text-sm sm:text-base font-bold text-[#F7F4EC] mt-0.5">
                        Welcome to The Shasti&apos;s Dormitory!
                      </h3>
                      <p className="text-[11px] text-[#F7F4EC]/80 mt-1 leading-relaxed">
                        Whether arriving from Guwahati sumos or returning from Cherrapunji&apos;s living root bridges, our sanitized quilts, 42&deg;C hot geysers, and quiet curtained pods are ready. Book online below for an immediate official receipt or connect on WhatsApp.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowWelcome(false)}
                      type="button"
                      className="absolute top-3 right-3 text-[#F7F4EC]/60 hover:text-[#F7F4EC] transition-colors p-1 cursor-pointer"
                      aria-label="Dismiss welcome note"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Dual Booking Mode Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#ECE7DA] rounded-xl border border-[#123B2A]/15 mb-6">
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

              {bookingError && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                    <span>{bookingError}</span>
                  </div>
                  <a
                    href={currentWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline shrink-0 hover:text-red-900"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4F5E56]">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg bg-white border ${
                        errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-[#123B2A]/20 focus:border-[#123B2A]'
                      } text-[#1C2923] placeholder:text-[#4F5E56]/50 focus:outline-none focus:ring-1`}
                      required
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                    Phone Number (WhatsApp) <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4F5E56]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="10-digit mobile number, e.g. 9876543210"
                      className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg bg-white border ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-[#123B2A]/20 focus:border-[#123B2A]'
                      } text-[#1C2923] placeholder:text-[#4F5E56]/50 focus:outline-none focus:ring-1`}
                      required
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Date Selection (Check-in and Check-out) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkInDate" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                      Check-in Date <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4F5E56]">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <input
                        type="date"
                        id="checkInDate"
                        name="checkInDate"
                        min={getTodayString()}
                        value={formData.checkInDate}
                        onChange={(e) => {
                          setFormData({ ...formData, checkInDate: e.target.value });
                          if (errors.checkInDate) setErrors({ ...errors, checkInDate: '' });
                        }}
                        className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg bg-white border ${
                          errors.checkInDate ? 'border-red-500' : 'border-[#123B2A]/20 focus:border-[#123B2A]'
                        } text-[#1C2923] focus:outline-none`}
                        required
                      />
                    </div>
                    {errors.checkInDate && (
                      <p className="text-xs text-red-600 mt-1">{errors.checkInDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkOutDate" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                      Check-out Date <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#4F5E56]">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <input
                        type="date"
                        id="checkOutDate"
                        name="checkOutDate"
                        min={formData.checkInDate || getTodayString()}
                        value={formData.checkOutDate}
                        onChange={(e) => {
                          setFormData({ ...formData, checkOutDate: e.target.value });
                          if (errors.checkOutDate) setErrors({ ...errors, checkOutDate: '' });
                        }}
                        className={`w-full pl-10 pr-4 py-3 text-sm rounded-lg bg-white border ${
                          errors.checkOutDate ? 'border-red-500' : 'border-[#123B2A]/20 focus:border-[#123B2A]'
                        } text-[#1C2923] focus:outline-none`}
                        required
                      />
                    </div>
                    {errors.checkOutDate && (
                      <p className="text-xs text-red-600 mt-1">{errors.checkOutDate}</p>
                    )}
                  </div>
                </div>

                {/* Number of Guests & Interactive Bunk Pods */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="guests" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923]">
                      Number of Guests (1–10) <span className="text-red-600">*</span>
                    </label>
                    <span className="text-xs font-bold text-[#C89A3D]">
                      {formData.guests} {formData.guests === 1 ? 'Curtained Bunk' : 'Curtained Bunks'}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 mb-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                      const isSelected = formData.guests === num;
                      const isWithinRange = num <= formData.guests;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData({ ...formData, guests: num })}
                          className={`h-11 rounded-lg font-mono text-xs font-bold transition-all flex flex-col items-center justify-center border ${
                            isSelected
                              ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-sm ring-2 ring-[#C89A3D]'
                              : isWithinRange
                              ? 'bg-[#123B2A]/10 text-[#123B2A] border-[#123B2A]/20'
                              : 'bg-white text-[#4F5E56] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                          }`}
                        >
                          <span className="text-[9px] uppercase tracking-tighter opacity-70">Bed</span>
                          <span>{num}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bunk Level Preference (Upper vs Lower vs Any) */}
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-2">
                    Bunk Preference
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'lower', title: 'Lower Bunk', desc: 'Easy in/out access' },
                      { id: 'upper', title: 'Upper Bunk', desc: 'Top view sanctuary' },
                      { id: 'any', title: 'Any Bunk', desc: 'Flexible allocation' },
                    ].map((pref) => (
                      <button
                        key={pref.id}
                        type="button"
                        onClick={() => setBunkPreference(pref.id as 'lower' | 'upper' | 'any')}
                        className={`p-2.5 rounded-lg text-left border transition-all ${
                          bunkPreference === pref.id
                            ? 'bg-[#123B2A] text-[#F7F4EC] border-[#123B2A] shadow-xs'
                            : 'bg-white text-[#1C2923] border-[#123B2A]/15 hover:bg-[#123B2A]/5'
                        }`}
                      >
                        <div className="text-xs font-bold">{pref.title}</div>
                        <div className={`text-[10px] ${bunkPreference === pref.id ? 'text-[#F7F4EC]/75' : 'text-[#4F5E56]'}`}>
                          {pref.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider font-semibold text-[#1C2923] mb-1.5">
                    Additional Message / Special Requests <span className="text-xs text-[#4F5E56] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Approximate arrival time, parking requirement, or group requests..."
                    className="w-full px-4 py-3 text-sm rounded-lg bg-white border border-[#123B2A]/20 text-[#1C2923] placeholder:text-[#4F5E56]/50 focus:border-[#123B2A] focus:outline-none resize-none"
                  />
                </div>

                {/* Submit Action Buttons */}
                <div className="space-y-2.5 pt-2">
                  {bookingMode === 'website' ? (
                    <>
                      <button
                        type="submit"
                        className="w-full py-4 px-6 rounded-lg bg-[#123B2A] hover:bg-[#0A241A] text-[#F7F4EC] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99] focus:outline-none cursor-pointer"
                      >
                        <Receipt className="w-4 h-4 text-[#C89A3D]" />
                        <span>Confirm Booking &amp; Generate Instant Receipt</span>
                        <ArrowUpRight className="w-4 h-4 text-[#C89A3D]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setBookingMode('whatsapp');
                          if (validate()) {
                            window.open(currentWhatsAppUrl, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        className="w-full py-2.5 px-4 rounded-lg bg-transparent text-[#0F6030] border border-[#0F6030]/30 hover:bg-[#0F6030]/10 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Or Reserve via WhatsApp Directly</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="submit"
                        className="w-full py-4 px-6 rounded-lg bg-[#0F6030] hover:bg-[#0A4723] text-[#F7F4EC] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99] focus:outline-none cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-[#25D366]" />
                        <span>Send Booking Request on WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F7F4EC]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowQrCode(!showQrCode)}
                        className="w-full py-2.5 px-4 rounded-lg bg-transparent text-[#123B2A] border border-[#123B2A]/20 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#123B2A]/5 transition-colors cursor-pointer"
                      >
                        <QrCode className="w-4 h-4 text-[#C89A3D]" />
                        <span>{showQrCode ? 'Hide Phone QR Code' : 'Scan with Mobile Phone Camera (Desktop QR)'}</span>
                      </button>
                    </>
                  )}
                </div>

                {/* Active Receipt Notice Card */}
                {activeReceipt && (
                  <div className="p-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-between gap-3 text-xs text-[#0F6030]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[#0F6030]" />
                      <div>
                        <div className="font-bold text-[#0A241A]">Booking Confirmed! Folio: {activeReceipt.receiptNumber}</div>
                        <div className="text-[11px] text-[#4F5E56]">Official tourist register receipt generated.</div>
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

                {/* Submitted WhatsApp Notice */}
                {isSubmitted && bookingMode === 'whatsapp' && (
                  <div className="p-3.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 flex items-center gap-2.5 text-xs text-[#0F6030] font-medium animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0F6030]" />
                    <span>WhatsApp opened in a new tab. Please press send to transmit your reservation request!</span>
                  </div>
                )}

                {/* Required Disclaimer */}
                <div className="p-3 rounded bg-[#ECE7DA]/60 border border-[#123B2A]/10 text-center">
                  <p className="text-xs text-[#4F5E56] leading-relaxed">
                    {bookingMode === 'website' 
                      ? 'Instant confirmed booking with downloadable Sadar PS compliant receipt. Pay upon check-in.'
                      : 'WhatsApp will open with your booking request. Availability will be confirmed by The Shasti\'s.'}
                  </p>
                </div>
              </form>
            </div>

            {/* Stay Summary, Dynamic QR Code & Previews (Right Side) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Summary Box */}
              <div className="bg-[#0A241A] rounded-2xl p-6 sm:p-7 text-[#F7F4EC] border border-[#F7F4EC]/15 shadow-xl">
                <div className="text-[10px] uppercase tracking-widest font-semibold text-[#C89A3D] mb-1">
                  Stay Summary
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold">
                  The Shasti&apos;s Dormitory
                </h3>
                <div className="text-xs text-[#F7F4EC]/75 mb-6">
                  Police Bazar &bull; Shillong
                </div>

                <div className="space-y-3 py-4 border-y border-[#F7F4EC]/15 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#F7F4EC]/70">Rate per Bunk</span>
                    <span className="font-medium text-[#C89A3D]">₹{BUSINESS_INFO.pricePerNight} / night</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F7F4EC]/70">Duration</span>
                    <span className="font-medium">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F7F4EC]/70">Guests / Bunk Beds</span>
                    <span className="font-medium">{formData.guests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F7F4EC]/70">Bunk Preference</span>
                    <span className="font-medium text-[#C89A3D] capitalize">{bunkPreference}</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#F7F4EC]/70">Estimated Total</div>
                    <div className="text-[10px] text-[#F7F4EC]/50">(Pay upon check-in)</div>
                  </div>
                  <div className="text-2xl font-serif font-bold text-[#C89A3D]">
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp QR Code (Desktop Scanning) */}
              {showQrCode && (
                <div className="bg-[#F7F4EC] rounded-2xl p-5 border border-[#123B2A]/15 text-center shadow-md">
                  <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#123B2A] mb-1">
                    <QrCode className="w-4 h-4 text-[#C89A3D]" />
                    <span>Instant Mobile Scan &bull; WhatsApp</span>
                  </div>
                  <p className="text-[11px] text-[#4F5E56] mb-3">
                    Point your phone camera at this code to open WhatsApp with your pre-filled details instantly.
                  </p>
                  <div className="inline-block p-2 rounded-xl bg-white border border-[#123B2A]/15 shadow-inner">
                    <img
                      src={qrCodeUrl}
                      alt="WhatsApp Booking QR Code"
                      width={160}
                      height={160}
                      className="mx-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2 text-[10px] text-[#4F5E56] font-mono">
                    Target: +91 99573 94551 &bull; Instant Host Link
                  </div>
                </div>
              )}

              {/* Message Preview Box with Copy Button */}
              <div className="bg-[#F7F4EC] rounded-xl p-5 border border-[#123B2A]/15 text-xs text-[#4F5E56]">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold uppercase tracking-wider text-[10px] text-[#123B2A] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Generated WhatsApp Message Preview</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-[#123B2A]/10 hover:bg-[#123B2A]/20 text-[#123B2A] transition-colors"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-[#0F6030]" /> : <Copy className="w-3 h-3" />}
                    <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-[11px] bg-white p-3 rounded border border-[#123B2A]/10 text-[#1C2923] leading-relaxed">
{messageText}
                </pre>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Official Printable & WhatsApp Receipt Modal */}
      <ReceiptModal
        receipt={activeReceipt}
        isOpen={showReceiptModal}
        onClose={() => setShowReceiptModal(false)}
      />
    </section>
  );
};
