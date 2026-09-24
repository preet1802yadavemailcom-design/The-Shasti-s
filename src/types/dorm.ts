import type { GalleryPhoto } from './index';

export type BunkStatus = 'available' | 'booked' | 'maintenance';

export interface BunkPod {
  id: number;
  name: string;
  tier: 'Lower' | 'Upper';
  type: string;
  status: BunkStatus;
  currentGuest?: {
    name: string;
    phone: string;
    checkIn: string;
    checkOut: string;
    members: number;
    notes?: string;
  };
}

export interface GuestHistoryRecord {
  id: string;
  guestName: string;
  phone: string;
  members: number;
  podId: number;
  podName: string;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  durationNights: number;
  amountPaid: number;
  status: 'Checked-Out' | 'Checked-In' | 'Reserved';
  originCity?: string;
  idProofType?: string;
  timestamp: string;
}

export interface SectionVisibilityMap {
  curtainSimulator: boolean;
  bunkFloorplan: boolean;
  tripCalculator: boolean;
  amenities: boolean;
  transitGuide: boolean;
  walkabilityRadar: boolean;
  packingChecklist: boolean;
  experienceSection: boolean;
  valueComparison: boolean;
  liveBeacon: boolean;
  soundscape: boolean;
  faqSection: boolean;
}

export interface AnnouncementNotice {
  active: boolean;
  message: string;
  type: 'info' | 'urgent' | 'offer';
  updatedAt: string;
}

export interface AdminCredentials {
  email: string;
  passwordHash: string; // plaintext or stored password
}

export interface BookingReceipt {
  receiptNumber: string; // e.g. SHASTI-REC-2026-8492
  guestName: string;
  phone: string;
  members: number;
  podNames: string[];
  bunkTierPreference: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  ratePerNight: number;
  subtotal: number;
  taxes: number; // 0
  totalAmount: number;
  paymentStatus: 'PAID & CONFIRMED' | 'GUARANTEED RESERVATION';
  paymentMethod: 'Instant Web Pay / UPI' | 'Pay at Reception';
  bookingTimestamp: string;
  notes?: string;
}

export interface RoomFinderVisitor {
  id: string;
  timestamp: string;
  action: string;
  device: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export interface DormState {
  bunks: BunkPod[];
  history: GuestHistoryRecord[];
  receipts: BookingReceipt[];
  photos: GalleryPhoto[];
  sectionVisibility: SectionVisibilityMap;
  announcement: AnnouncementNotice;
  credentials: AdminCredentials;
  pricePerNight: number;
}

export type AdminTabType = 'overview' | 'inventory' | 'history' | 'media' | 'visibility' | 'broadcast' | 'security';

