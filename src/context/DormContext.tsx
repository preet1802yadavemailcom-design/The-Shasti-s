import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { DormContext } from './dormContextCore';
import type { 
  BunkPod, 
  BunkStatus, 
  GuestHistoryRecord, 
  SectionVisibilityMap, 
  AnnouncementNotice, 
  DormState, 
  AdminCredentials 
} from '../types/dorm';
import type { GalleryPhoto } from '../types';
import { GALLERY_PHOTOS, BUSINESS_INFO } from '../data/businessData';

const STORAGE_KEY = 'the_shastis_dorm_store_v2';
const AUTH_SESSION_KEY = 'the_shastis_admin_session_v2';

function getRelativeDateString(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

const DEFAULT_CREDENTIALS: AdminCredentials = {
  email: 'theshastidormitory23@gmail.com',
  passwordHash: 'dormitory56',
};

const DEFAULT_BUNKS: BunkPod[] = [
  { id: 1, name: 'Pod 01', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 2, name: 'Pod 02', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { 
    id: 3, 
    name: 'Pod 03', 
    tier: 'Lower', 
    type: 'Lower Bunk & Direct Luggage Bay', 
    status: 'booked',
    currentGuest: {
      name: 'Anirudh Roy',
      phone: '+91 98310 44521',
      checkIn: getRelativeDateString(-1),
      checkOut: getRelativeDateString(1),
      members: 1,
      notes: 'Late arrival from Guwahati sumo'
    }
  },
  { id: 4, name: 'Pod 04', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 5, name: 'Pod 05', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 6, name: 'Pod 06', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { 
    id: 7, 
    name: 'Pod 07', 
    tier: 'Lower', 
    type: 'Lower Bunk & Direct Luggage Bay', 
    status: 'booked',
    currentGuest: {
      name: 'Tenzing & Friend',
      phone: '+91 94361 77890',
      checkIn: getRelativeDateString(0),
      checkOut: getRelativeDateString(2),
      members: 2,
      notes: 'Trekking to Double Decker Root Bridge'
    }
  },
  { id: 8, name: 'Pod 08', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 9, name: 'Pod 09', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 10, name: 'Pod 10', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
];

const DEFAULT_HISTORY: GuestHistoryRecord[] = [
  {
    id: 'gst-hist-101',
    guestName: 'Priyanka Sharma',
    phone: '+91 98765 43210',
    members: 2,
    podId: 1,
    podName: 'Pod 01 (Lower)',
    checkInDate: getRelativeDateString(-3),
    checkOutDate: getRelativeDateString(-1),
    durationNights: 2,
    amountPaid: 2000,
    status: 'Checked-Out',
    originCity: 'Guwahati, Assam',
    idProofType: 'Aadhaar Verified',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'gst-hist-102',
    guestName: 'Marcus Weber',
    phone: '+49 176 1234567',
    members: 1,
    podId: 5,
    podName: 'Pod 05 (Lower)',
    checkInDate: getRelativeDateString(-2),
    checkOutDate: getRelativeDateString(-1),
    durationNights: 1,
    amountPaid: 500,
    status: 'Checked-Out',
    originCity: 'Munich, Germany',
    idProofType: 'Passport Verified',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'gst-hist-103',
    guestName: 'Rohan & Sneha Patel',
    phone: '+91 94231 88990',
    members: 2,
    podId: 3,
    podName: 'Pod 03 (Lower)',
    checkInDate: getRelativeDateString(-6),
    checkOutDate: getRelativeDateString(-4),
    durationNights: 2,
    amountPaid: 2000,
    status: 'Checked-Out',
    originCity: 'Ahmedabad, Gujarat',
    idProofType: 'Aadhaar Verified',
    timestamp: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: 'gst-hist-104',
    guestName: 'David Lyngdoh',
    phone: '+91 94361 02938',
    members: 1,
    podId: 9,
    podName: 'Pod 09 (Lower)',
    checkInDate: getRelativeDateString(-7),
    checkOutDate: getRelativeDateString(-5),
    durationNights: 2,
    amountPaid: 1000,
    status: 'Checked-Out',
    originCity: 'Jowai, Meghalaya',
    idProofType: 'Voter ID Verified',
    timestamp: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 'gst-hist-105',
    guestName: 'Kavita Sen',
    phone: '+91 98300 11223',
    members: 1,
    podId: 2,
    podName: 'Pod 02 (Upper)',
    checkInDate: getRelativeDateString(-8),
    checkOutDate: getRelativeDateString(-6),
    durationNights: 2,
    amountPaid: 1000,
    status: 'Checked-Out',
    originCity: 'Kolkata, WB',
    idProofType: 'Aadhaar Verified',
    timestamp: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
  {
    id: 'gst-hist-106',
    guestName: 'Arun & Vikram Group',
    phone: '+91 97110 33445',
    members: 4,
    podId: 4,
    podName: 'Pods 04-07 (Group)',
    checkInDate: getRelativeDateString(-16),
    checkOutDate: getRelativeDateString(-13),
    durationNights: 3,
    amountPaid: 6000,
    status: 'Checked-Out',
    originCity: 'Bengaluru, Karnataka',
    idProofType: 'Driving License',
    timestamp: new Date(Date.now() - 13 * 86400000).toISOString(),
  },
  {
    id: 'gst-hist-107',
    guestName: 'Sunita Mehra',
    phone: '+91 98101 99887',
    members: 1,
    podId: 8,
    podName: 'Pod 08 (Upper)',
    checkInDate: getRelativeDateString(-22),
    checkOutDate: getRelativeDateString(-20),
    durationNights: 2,
    amountPaid: 1000,
    status: 'Checked-Out',
    originCity: 'Delhi NCR',
    idProofType: 'Aadhaar Verified',
    timestamp: new Date(Date.now() - 20 * 86400000).toISOString(),
  }
];

const DEFAULT_SECTIONS: SectionVisibilityMap = {
  curtainSimulator: true,
  bunkFloorplan: true,
  tripCalculator: true,
  amenities: true,
  transitGuide: true,
  walkabilityRadar: true,
  packingChecklist: true,
  experienceSection: true,
  valueComparison: true,
  liveBeacon: true,
  soundscape: true,
  faqSection: true,
};

const DEFAULT_ANNOUNCEMENT: AnnouncementNotice = {
  active: false,
  message: '⚠️ 24/7 on-site staff awake tonight for late highway sumos. Direct check-ins welcome!',
  type: 'info',
  updatedAt: new Date().toISOString(),
};

const INITIAL_STATE: DormState = {
  bunks: DEFAULT_BUNKS,
  history: DEFAULT_HISTORY,
  photos: GALLERY_PHOTOS,
  sectionVisibility: DEFAULT_SECTIONS,
  announcement: DEFAULT_ANNOUNCEMENT,
  credentials: DEFAULT_CREDENTIALS,
  pricePerNight: BUSINESS_INFO.pricePerNight,
};

export const DormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DormState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...INITIAL_STATE,
          ...parsed,
          credentials: {
            ...DEFAULT_CREDENTIALS,
            ...(parsed.credentials || {}),
          },
          sectionVisibility: {
            ...DEFAULT_SECTIONS,
            ...(parsed.sectionVisibility || {}),
          },
        };
      }
    } catch (e) {
      console.warn('Could not parse stored dorm state:', e);
    }
    return INITIAL_STATE;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  });

  const saveState = useCallback((newState: DormState) => {
    setState(newState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('the_shastis_live_sync');
        bc.postMessage({ type: 'DORM_STATE_UPDATE', payload: newState });
        bc.close();
      }
    } catch (e) {
      console.error('Failed to save dorm state:', e);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setState(parsed);
        } catch {
          // ignore
        }
      }
    };

    let bc: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel('the_shastis_live_sync');
      bc.onmessage = (msg) => {
        if (msg.data?.type === 'DORM_STATE_UPDATE' && msg.data.payload) {
          setState(msg.data.payload);
        }
      };
    }

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      if (bc) bc.close();
    };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const targetEmail = state.credentials.email.toLowerCase();

    if (cleanEmail === targetEmail && password === state.credentials.passwordHash) {
      setIsAuthenticated(true);
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password. Please verify credentials.' };
  }, [state.credentials]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  }, []);

  const changePassword = useCallback((currentPassword: string, newPassword: string) => {
    if (currentPassword !== state.credentials.passwordHash) {
      return { success: false, error: 'Current password does not match.' };
    }
    if (!newPassword || newPassword.length < 5) {
      return { success: false, error: 'New password must be at least 5 characters long.' };
    }

    const updatedState: DormState = {
      ...state,
      credentials: {
        ...state.credentials,
        passwordHash: newPassword,
      },
    };
    saveState(updatedState);
    return { success: true };
  }, [state, saveState]);

  const checkInGuest = useCallback((podId: number, guestData: { name: string; phone: string; checkIn: string; checkOut: string; members: number; notes?: string }) => {
    const updatedBunks = state.bunks.map((bunk) => {
      if (bunk.id === podId) {
        return {
          ...bunk,
          status: 'booked' as BunkStatus,
          currentGuest: guestData,
        };
      }
      return bunk;
    });

    const updatedState: DormState = {
      ...state,
      bunks: updatedBunks,
    };
    saveState(updatedState);
  }, [state, saveState]);

  const checkOutGuest = useCallback((podId: number) => {
    const targetBunk = state.bunks.find((b) => b.id === podId);
    let newHistoryRecord: GuestHistoryRecord | null = null;

    if (targetBunk && targetBunk.currentGuest) {
      const checkInDate = new Date(targetBunk.currentGuest.checkIn);
      const checkOutDate = new Date();
      const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
      const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
      const members = targetBunk.currentGuest.members || 1;

      newHistoryRecord = {
        id: `gst-hist-${Date.now()}`,
        guestName: targetBunk.currentGuest.name,
        phone: targetBunk.currentGuest.phone,
        members,
        podId: targetBunk.id,
        podName: `${targetBunk.name} (${targetBunk.tier})`,
        checkInDate: targetBunk.currentGuest.checkIn,
        checkOutDate: getRelativeDateString(0),
        durationNights: nights,
        amountPaid: nights * members * state.pricePerNight,
        status: 'Checked-Out',
        originCity: 'Touring Meghalaya',
        idProofType: 'Verified on Entry',
        timestamp: new Date().toISOString(),
      };
    }

    const updatedBunks = state.bunks.map((bunk) => {
      if (bunk.id === podId) {
        return {
          ...bunk,
          status: 'available' as BunkStatus,
          currentGuest: undefined,
        };
      }
      return bunk;
    });

    const updatedState: DormState = {
      ...state,
      bunks: updatedBunks,
      history: newHistoryRecord ? [newHistoryRecord, ...state.history] : state.history,
    };
    saveState(updatedState);
  }, [state, saveState]);

  const setBunkStatus = useCallback((podId: number, status: BunkStatus) => {
    const updatedBunks = state.bunks.map((bunk) => {
      if (bunk.id === podId) {
        return {
          ...bunk,
          status,
          ...(status === 'available' ? { currentGuest: undefined } : {}),
        };
      }
      return bunk;
    });

    saveState({
      ...state,
      bunks: updatedBunks,
    });
  }, [state, saveState]);

  const toggleSection = useCallback((sectionKey: keyof SectionVisibilityMap) => {
    const updatedState: DormState = {
      ...state,
      sectionVisibility: {
        ...state.sectionVisibility,
        [sectionKey]: !state.sectionVisibility[sectionKey],
      },
    };
    saveState(updatedState);
  }, [state, saveState]);

  const updateAnnouncement = useCallback((notice: Partial<AnnouncementNotice>) => {
    const updatedState: DormState = {
      ...state,
      announcement: {
        ...state.announcement,
        ...notice,
        updatedAt: new Date().toISOString(),
      },
    };
    saveState(updatedState);
  }, [state, saveState]);

  const addPhoto = useCallback((photo: GalleryPhoto) => {
    const updatedState: DormState = {
      ...state,
      photos: [photo, ...state.photos],
    };
    saveState(updatedState);
  }, [state, saveState]);

  const deletePhoto = useCallback((id: string) => {
    const updatedState: DormState = {
      ...state,
      photos: state.photos.filter((p) => p.id !== id),
    };
    saveState(updatedState);
  }, [state, saveState]);

  const resetPhotos = useCallback(() => {
    const updatedState: DormState = {
      ...state,
      photos: GALLERY_PHOTOS,
    };
    saveState(updatedState);
  }, [state, saveState]);

  const updatePricePerNight = useCallback((price: number) => {
    saveState({
      ...state,
      pricePerNight: price,
    });
  }, [state, saveState]);

  const resetToDefaults = useCallback(() => {
    saveState(INITIAL_STATE);
  }, [saveState]);

  const stats = useMemo(() => {
    const totalBunks = state.bunks.length;
    const bookedCount = state.bunks.filter((b) => b.status === 'booked').length;
    const maintenanceCount = state.bunks.filter((b) => b.status === 'maintenance').length;
    const availableCount = state.bunks.filter((b) => b.status === 'available').length;
    const occupancyPercent = Math.round((bookedCount / totalBunks) * 100);

    return {
      totalBunks,
      bookedCount,
      availableCount,
      maintenanceCount,
      occupancyPercent,
    };
  }, [state.bunks]);

  return (
    <DormContext.Provider
      value={{
        state,
        isAuthenticated,
        login,
        logout,
        changePassword,
        checkInGuest,
        checkOutGuest,
        setBunkStatus,
        toggleSection,
        updateAnnouncement,
        addPhoto,
        deletePhoto,
        resetPhotos,
        updatePricePerNight,
        resetToDefaults,
        stats,
      }}
    >
      {children}
    </DormContext.Provider>
  );
};
