import { createContext } from 'react';
import type { 
  DormState, 
  BunkStatus, 
  SectionVisibilityMap, 
  AnnouncementNotice 
} from '../types/dorm';
import type { GalleryPhoto } from '../types';

export interface DormContextType {
  state: DormState;
  isAuthenticated: boolean;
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
  stats: {
    totalBunks: number;
    bookedCount: number;
    availableCount: number;
    maintenanceCount: number;
    occupancyPercent: number;
  };
}

export const DormContext = createContext<DormContextType | null>(null);
