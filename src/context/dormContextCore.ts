import { createContext } from 'react';
import type { 
  DormState, 
  BunkStatus, 
  SectionVisibilityMap, 
  AnnouncementNotice,
  BookingReceipt,
  RoomFinderVisitor
} from '../types/dorm';
import type { GalleryPhoto } from '../types';

export interface DormContextType {
  state: DormState;
  isAuthenticated: boolean;
  roomFinders: RoomFinderVisitor[];
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => { success: boolean; error?: string };
  checkInGuest: (podId: number, guestData: { name: string; phone: string; checkIn: string; checkOut: string; members: number; notes?: string }) => void;
  checkOutGuest: (podId: number) => void;
  setBunkStatus: (podId: number, status: BunkStatus) => void;
  addPod: (podData: { name: string; tier: 'Lower' | 'Upper'; type?: string }) => void;
  deletePod: (podId: number) => void;
  addHistoricalRecord: (record: { guestName: string; phone: string; podName: string; members: number; checkInDate: string; checkOutDate: string; durationNights: number; amountPaid: number; originCity?: string; idProofType?: string }) => void;
  deleteHistoricalRecord: (id: string) => void;
  toggleSection: (sectionKey: keyof SectionVisibilityMap) => void;
  updateAnnouncement: (notice: Partial<AnnouncementNotice>) => void;
  addPhoto: (photo: GalleryPhoto) => void;
  deletePhoto: (id: string) => void;
  resetPhotos: () => void;
  updatePricePerNight: (price: number) => void;
  resetToDefaults: () => void;
  bookViaWebsite: (bookingData: { 
    guestName: string; 
    phone: string; 
    checkIn: string; 
    checkOut: string; 
    members: number; 
    bunkPreference: 'lower' | 'upper' | 'any'; 
    notes?: string; 
  }) => { success: boolean; receipt?: BookingReceipt; error?: string };
  broadcastRoomSearch: (searchInfo: { action: string; guests: number; checkIn?: string; checkOut?: string }) => void;
  deleteReceipt: (receiptNumber: string) => void;
  stats: {
    totalBunks: number;
    bookedCount: number;
    availableCount: number;
    maintenanceCount: number;
    occupancyPercent: number;
  };
}

export const DormContext = createContext<DormContextType | null>(null);
