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

export interface DormState {
  bunks: BunkPod[];
  history: GuestHistoryRecord[];
  photos: GalleryPhoto[];
  sectionVisibility: SectionVisibilityMap;
  announcement: AnnouncementNotice;
  credentials: AdminCredentials;
  pricePerNight: number;
}
