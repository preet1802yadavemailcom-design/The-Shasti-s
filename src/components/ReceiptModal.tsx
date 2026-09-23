import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Share2, 
  Copy, 
  Check, 
  ShieldCheck, 
  User, 
  Phone, 
  Bed 
} from 'lucide-react';
import type { BookingReceipt } from '../types/dorm';
import { BUSINESS_INFO } from '../data/businessData';

interface ReceiptModalProps {
  receipt: BookingReceipt | null;
  isOpen: boolean;
  onClose: () => void;
  isAdminView?: boolean;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  receipt,
  isOpen,
  onClose,
  isAdminView = false,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !receipt) return null;

  const cleanedPhone = receipt.phone.replace(/[\s\-()+]/g, '').replace(/^91/, '');

  const buildReceiptWhatsAppText = () => {
    return [
      "🧾 *THE SHASTI'S DORMITORY — OFFICIAL BOOKING RECEIPT*",
      "📍 Thana Road, Near Sadar Police Station, Police Bazar, Shillong 793001",
      `📞 Host WhatsApp: ${BUSINESS_INFO.phone}`,
      "",
      `*Receipt Folio:* ${receipt.receiptNumber}`,
      `*Guest Name:* ${receipt.guestName}`,
      `*Guest WhatsApp:* +91 ${cleanedPhone}`,
      `*Allocated Pod(s):* ${receipt.podNames.length > 0 ? receipt.podNames.join(', ') : 'Curtained Bunk Pod'}`,
      `*Bunk Preference:* ${receipt.bunkTierPreference}`,
      `*Total Members:* ${receipt.members} Person(s)`,
      `*Check-in Date:* ${receipt.checkInDate} (24/7 Front Desk · Anytime Check-in)`,
      `*Check-out Date:* ${receipt.checkOutDate} (11:00 AM)`,
      `*Duration:* ${receipt.nights} Night(s)`,
      "",
      "--- FINANCIAL BREAKDOWN ---",
      `*Rate per Night:* ₹${receipt.ratePerNight} flat`,
      `*Platform / Hidden Fees:* ₹0.00`,
      `*Total Paid / Due:* ₹${receipt.totalAmount.toLocaleString('en-IN')}`,
      `*Status:* ${receipt.paymentStatus}`,
      `*Payment Method:* ${receipt.paymentMethod}`,
      "",
      "--- POLICE BAZAR VERIFICATION ---",
      "🛡️ Registered under Sadar Police Station tourist reporting compliance.",
      "⚠️ Please present any valid Govt ID (Aadhaar/Passport/Voter ID) upon arrival.",
      "",
      "Khublei Shibun! Your quiet pine sanctuary in Police Bazar awaits you. 🌲✨"
    ].join('\n');
  };

  const receiptText = buildReceiptWhatsAppText();
  const guestWhatsAppUrl = `https://wa.me/91${cleanedPhone}?text=${encodeURIComponent(receiptText)}`;
  const qrVerificationUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    `THE SHASTI DORMITORY FOLIO: ${receipt.receiptNumber} | GUEST: ${receipt.guestName} | AMOUNT: INR ${receipt.totalAmount}`
  )}&color=0A241A`;

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#05130D]/85 backdrop-blur-md overflow-y-auto animate-in fade-in print:p-0 print:bg-white print:static print:overflow-visible"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-title"
    >
      <div className="relative w-full max-w-2xl bg-[#F7F4EC] text-[#1C2923] rounded-2xl shadow-2xl border border-[#C89A3D]/40 overflow-hidden my-auto print:border print:border-black/50 print:rounded-lg print:shadow-none print:max-w-none print:w-full print:my-0 print:bg-white">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="print:hidden flex items-center justify-between px-5 py-3.5 bg-[#0A241A] text-[#F7F4EC] border-b border-[#C89A3D]/30">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#C89A3D] font-semibold">
              Official Guest Folio Receipt
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-[#F7F4EC] transition-colors cursor-pointer"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5 text-[#C89A3D]" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg hover:bg-white/15 text-[#F7F4EC]/75 hover:text-[#F7F4EC] transition-colors cursor-pointer"
              aria-label="Close receipt"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper Container */}
        <div id="printable-receipt" className="p-5 sm:p-7 print:p-4 font-sans print:text-black print:bg-white">
          
          {/* Header & Logo */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-[#123B2A]/20 print:border-black/30">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#C89A3D] font-bold">
                Boutique Dormitory &bull; Shillong
              </div>
              <h2 id="receipt-title" className="font-serif text-2xl sm:text-3xl font-bold text-[#0A241A] mt-0.5">
                {BUSINESS_INFO.brand}
              </h2>
              <p className="text-xs text-[#4F5E56] mt-1 max-w-sm leading-relaxed">
                Thana Road, Near Sadar Police Station, Police Bazar, <br />
                Shillong, Meghalaya 793001 &bull; 24/7 Monitored Front Desk
              </p>
              <div className="flex items-center gap-2 text-[11px] text-[#0F6030] font-medium mt-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sadar PS Tourist Register Jurisdiction</span>
              </div>
            </div>

            <div className="sm:text-right">
              <div className="inline-block px-3 py-1 rounded-full bg-[#0F6030]/15 text-[#0F6030] text-xs font-mono font-bold tracking-wider mb-2">
                {receipt.paymentStatus}
              </div>
              <div className="font-mono text-xs text-[#4F5E56]">
                Folio: <span className="font-bold text-[#0A241A]">{receipt.receiptNumber}</span>
              </div>
              <div className="text-[11px] text-[#4F5E56]/70 mt-0.5">
                Issued: {new Date(receipt.bookingTimestamp).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </div>
            </div>
          </div>

          {/* Guest & Reservation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 print:py-3 print:gap-3 border-b border-[#123B2A]/15 print:border-black/20 text-xs">
            
            {/* Guest Details */}
            <div className="space-y-2.5 print:space-y-1 p-3.5 print:p-2.5 rounded-xl bg-[#ECE7DA]/70 print:bg-gray-50 border border-[#123B2A]/10 print:border-gray-200">
              <div className="text-[10px] uppercase tracking-wider font-bold text-[#4F5E56]">
                Guest Information
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />
                <span className="font-bold text-sm text-[#0A241A]">{receipt.guestName}</span>
              </div>
              <div className="flex items-center gap-2 text-[#4F5E56]">
                <Phone className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />
                <span className="font-mono">+91 {cleanedPhone}</span>
              </div>
              <div className="flex items-center gap-2 text-[#4F5E56]">
                <Bed className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />
                <span>{receipt.members} Guest{receipt.members > 1 ? 's' : ''} ({receipt.bunkTierPreference} Preference)</span>
              </div>
            </div>

            {/* Stay Dates */}
            <div className="space-y-2.5 print:space-y-1 p-3.5 print:p-2.5 rounded-xl bg-[#ECE7DA]/70 print:bg-gray-50 border border-[#123B2A]/10 print:border-gray-200">
              <div className="text-[10px] uppercase tracking-wider font-bold text-[#4F5E56]">
                Stay Timeline
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#4F5E56]">Check-in:</span>
                <span className="font-bold text-[#0A241A]">{receipt.checkInDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#4F5E56]">Check-out:</span>
                <span className="font-bold text-[#0A241A]">{receipt.checkOutDate}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[#123B2A]/10 print:border-gray-200">
                <span className="text-[#4F5E56]">Duration:</span>
                <span className="font-bold text-[#C89A3D]">{receipt.nights} Night{receipt.nights > 1 ? 's' : ''}</span>
              </div>
            </div>

          </div>

          {/* Pods Allocated */}
          <div className="py-4 print:py-2.5 border-b border-[#123B2A]/15 print:border-black/20 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#4F5E56]">
                Assigned Pod(s) &amp; Facilities
              </span>
              <span className="text-[11px] font-mono text-[#0F6030] font-semibold">
                Privacy Curtain &bull; 42&deg;C Hot Geysers &bull; 24/7 Access
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {receipt.podNames.length > 0 ? (
                receipt.podNames.map((name) => (
                  <span 
                    key={name} 
                    className="inline-flex items-center gap-1.5 px-3 py-1 print:py-0.5 rounded-lg bg-[#123B2A] text-[#F7F4EC] font-mono font-bold text-xs shadow-xs"
                  >
                    <Bed className="w-3 h-3 text-[#C89A3D]" />
                    <span>{name}</span>
                  </span>
                ))
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#123B2A] text-[#F7F4EC] font-mono font-bold text-xs">
                  {receipt.members} x Curtained Dormitory Bunk
                </span>
              )}
            </div>
          </div>

          {/* Charges Table */}
          <div className="py-4 print:py-2.5 border-b-2 border-dashed border-[#123B2A]/20 print:border-black/30 text-xs">
            <div className="flex justify-between py-1 print:py-0.5 text-[#4F5E56]">
              <span>Bunk Accommodation ({receipt.members} Pod{receipt.members > 1 ? 's' : ''} &times; {receipt.nights} Night{receipt.nights > 1 ? 's' : ''} @ ₹{receipt.ratePerNight}/night)</span>
              <span className="font-mono font-semibold text-[#0A241A]">₹{receipt.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 print:py-0.5 text-[#4F5E56]">
              <span>Taxes &amp; Extra Surcharges</span>
              <span className="font-mono font-semibold text-[#0F6030]">₹0.00 (Zero Hidden Fees)</span>
            </div>
            <div className="flex justify-between items-center pt-2.5 print:pt-1.5 mt-2 border-t border-[#123B2A]/15 print:border-gray-200">
              <div>
                <div className="font-serif text-base sm:text-lg font-bold text-[#0A241A]">
                  Total Amount Paid / Reserved
                </div>
                <div className="text-[10px] text-[#4F5E56]">
                  Method: {receipt.paymentMethod}
                </div>
              </div>
              <div className="font-serif text-2xl print:text-xl font-bold text-[#0A241A] text-right">
                ₹{receipt.totalAmount.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Police Station Compliance & QR Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 print:pt-2.5">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg border border-[#123B2A]/20 shadow-xs shrink-0">
                <img 
                  src={qrVerificationUrl} 
                  alt="Receipt Verification QR" 
                  width={64} 
                  height={64} 
                  className="rounded"
                />
              </div>
              <div className="text-[11px] text-[#4F5E56] leading-snug">
                <div className="font-bold text-[#0A241A] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0F6030]" />
                  <span>Sadar Police Station Compliance</span>
                </div>
                <div>Tourist record logged for Police Bazar safety.</div>
                <div className="text-[10px] text-[#4F5E56]/70 mt-0.5">Keep this receipt on phone during travel.</div>
              </div>
            </div>

            <div className="text-right text-[10px] font-mono text-[#4F5E56]/70">
              <div>The Shasti&apos;s Dormitory Management</div>
              <div>Police Bazar, Shillong &bull; Meghalaya</div>
            </div>
          </div>

        </div>

        {/* Action Buttons (Hidden on Print) */}
        <div className="print:hidden px-6 py-4 bg-[#ECE7DA] border-t border-[#123B2A]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={guestWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0F6030] hover:bg-[#0A4723] text-[#F7F4EC] text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#25D366]" />
              <span>{isAdminView ? 'Send Receipt to Guest WhatsApp' : 'Send to My WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-white text-[#123B2A] border border-[#123B2A]/20 hover:bg-[#123B2A]/5 text-xs font-semibold transition-colors cursor-pointer"
              title="Copy receipt details"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F6030]" />
                  <span className="text-[#0F6030]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#4F5E56]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto py-2 px-4 rounded-xl bg-transparent hover:bg-black/5 text-[#4F5E56] text-xs font-medium transition-colors cursor-pointer"
          >
            Done / Close
          </button>
        </div>

      </div>
    </div>
  );
};
