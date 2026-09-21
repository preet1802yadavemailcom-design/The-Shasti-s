import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { DormContext } from './dormContextCore';
import type { 
  BunkPod, 
  BunkStatus, 
  GuestHistoryRecord, 
  SectionVisibilityMap, 
  AnnouncementNotice, 
  DormState, 
  AdminCredentials,
  BookingReceipt,
  RoomFinderVisitor
} from '../types/dorm';
import type { GalleryPhoto } from '../types';
import { GALLERY_PHOTOS, BUSINESS_INFO } from '../data/businessData';

const STORAGE_KEY = 'the_shastis_dorm_store_v3';
const AUTH_SESSION_KEY = 'the_shastis_admin_session_v3';

function getRelativeDateString(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

const DEFAULT_CREDENTIALS: AdminCredentials = {
  email: 'theshastidormitory23@gmail.com',
  passwordHash: 'dormitory56',
};

// Clean, verified 10-pod initial dormitory state with zero dummy guests
const DEFAULT_BUNKS: BunkPod[] = [
  { id: 1, name: 'Pod 01', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 2, name: 'Pod 02', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 3, name: 'Pod 03', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 4, name: 'Pod 04', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 5, name: 'Pod 05', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 6, name: 'Pod 06', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 7, name: 'Pod 07', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 8, name: 'Pod 08', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
  { id: 9, name: 'Pod 09', tier: 'Lower', type: 'Lower Bunk & Direct Luggage Bay', status: 'available' },
  { id: 10, name: 'Pod 10', tier: 'Upper', type: 'Upper Bunk Sanctuary', status: 'available' },
];

// Clean history starts with zero dummy data - populated as real guests are checked in/out or logged by host
const DEFAULT_HISTORY: GuestHistoryRecord[] = [];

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
  receipts: [],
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
          receipts: parsed.receipts || [],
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

  const [roomFinders, setRoomFinders] = useState<RoomFinderVisitor[]>(() => [
    {
      id: 'finder-init',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action: 'Checking Curtained Bunks for Tonight',
      device: typeof navigator !== 'undefined' && /Mobi|Android/i.test(navigator.userAgent) ? '📱 Mobile Traveler' : '💻 Desktop Explorer',
      guests: 1,
    }
  ]);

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
        } else if (msg.data?.type === 'ROOM_SEARCH_EVENT' && msg.data.payload) {
          setRoomFinders((prev) => [msg.data.payload, ...prev.slice(0, 19)]);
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

  // Check-in guest to a specific bunk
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

  // Check-out guest: frees up bunk and moves record to history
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

  // Host template action: Add a new pod directly from dashboard
  const addPod = useCallback((podData: { name: string; tier: 'Lower' | 'Upper'; type?: string }) => {
    const nextId = state.bunks.length > 0 ? Math.max(...state.bunks.map((b) => b.id)) + 1 : 1;
    const newPod: BunkPod = {
      id: nextId,
      name: podData.name.trim() || `Pod ${nextId < 10 ? '0' + nextId : nextId}`,
      tier: podData.tier,
      type: podData.type?.trim() || `${podData.tier} Bunk Sanctuary`,
      status: 'available',
    };

    saveState({
      ...state,
      bunks: [...state.bunks, newPod],
    });
  }, [state, saveState]);

  // Host action: Delete a pod
  const deletePod = useCallback((podId: number) => {
    saveState({
      ...state,
      bunks: state.bunks.filter((b) => b.id !== podId),
    });
  }, [state, saveState]);

  // Host template action: Add a historical guest record manually
  const addHistoricalRecord = useCallback((record: { 
    guestName: string; 
    phone: string; 
    podName: string; 
    members: number; 
    checkInDate: string; 
    checkOutDate: string; 
    durationNights: number; 
    amountPaid: number; 
    originCity?: string; 
    idProofType?: string; 
  }) => {
    const newRecord: GuestHistoryRecord = {
      id: `gst-hist-${Date.now()}`,
      guestName: record.guestName.trim(),
      phone: record.phone.trim(),
      members: record.members || 1,
      podId: 0,
      podName: record.podName,
      checkInDate: record.checkInDate,
      checkOutDate: record.checkOutDate,
      durationNights: record.durationNights || 1,
      amountPaid: record.amountPaid || 0,
      status: 'Checked-Out',
      originCity: record.originCity?.trim() || 'Touring Meghalaya',
      idProofType: record.idProofType?.trim() || 'Verified on Entry',
      timestamp: new Date().toISOString(),
    };

    saveState({
      ...state,
      history: [newRecord, ...state.history],
    });
  }, [state, saveState]);

  const deleteHistoricalRecord = useCallback((id: string) => {
    saveState({
      ...state,
      history: state.history.filter((h) => h.id !== id),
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

  const broadcastRoomSearch = useCallback((searchInfo: { action: string; guests: number; checkIn?: string; checkOut?: string }) => {
    const finder: RoomFinderVisitor = {
      id: `visitor-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action: searchInfo.action,
      device: typeof navigator !== 'undefined' && /Mobi|Android/i.test(navigator.userAgent) ? '📱 Mobile Traveler' : '💻 Desktop Explorer',
      checkIn: searchInfo.checkIn,
      checkOut: searchInfo.checkOut,
      guests: searchInfo.guests,
    };
    setRoomFinders((prev) => [finder, ...prev.slice(0, 19)]);

    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('the_shastis_live_sync');
        bc.postMessage({ type: 'ROOM_SEARCH_EVENT', payload: finder });
        bc.close();
      }
    } catch {
      // ignore
    }
  }, []);

  const bookViaWebsite = useCallback((bookingData: { 
    guestName: string; 
    phone: string; 
    checkIn: string; 
    checkOut: string; 
    members: number; 
    bunkPreference: 'lower' | 'upper' | 'any'; 
    notes?: string; 
  }): { success: boolean; receipt?: BookingReceipt; error?: string } => {
    const availableBunks = state.bunks.filter((b) => b.status === 'available');
    if (availableBunks.length === 0) {
      return { success: false, error: 'All bunks are currently reserved for tonight. Please contact host on WhatsApp for waiting list.' };
    }

    const needed = Math.min(bookingData.members, availableBunks.length);
    let sortedBunks = [...availableBunks];
    if (bookingData.bunkPreference === 'lower') {
      sortedBunks.sort((a, _b) => (a.tier === 'Lower' ? -1 : 1));
    } else if (bookingData.bunkPreference === 'upper') {
      sortedBunks.sort((a, _b) => (a.tier === 'Upper' ? -1 : 1));
    }
    const allocatedBunks = sortedBunks.slice(0, needed);
    const allocatedIds = new Set(allocatedBunks.map((b) => b.id));

    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const diffTime = end.getTime() - start.getTime();
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    const rate = state.pricePerNight || 500;
    const totalAmount = nights * needed * rate;
    const folioNumber = `SHASTI-REC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const receipt: BookingReceipt = {
      receiptNumber: folioNumber,
      guestName: bookingData.guestName.trim(),
      phone: bookingData.phone.trim(),
      members: needed,
      podNames: allocatedBunks.map((b) => b.name),
      bunkTierPreference: bookingData.bunkPreference.toUpperCase(),
      checkInDate: bookingData.checkIn,
      checkOutDate: bookingData.checkOut,
      nights,
      ratePerNight: rate,
      subtotal: totalAmount,
      taxes: 0,
      totalAmount,
      paymentStatus: 'PAID & CONFIRMED',
      paymentMethod: 'Instant Web Pay / UPI',
      bookingTimestamp: new Date().toISOString(),
      notes: bookingData.notes,
    };

    const updatedBunks = state.bunks.map((b) => {
      if (allocatedIds.has(b.id)) {
        return {
          ...b,
          status: 'booked' as BunkStatus,
          currentGuest: {
            name: bookingData.guestName.trim(),
            phone: bookingData.phone.trim(),
            checkIn: bookingData.checkIn,
            checkOut: bookingData.checkOut,
            members: 1,
            notes: `Web Booking (Folio: ${folioNumber})${bookingData.notes ? ` - ${bookingData.notes}` : ''}`,
          },
        };
      }
      return b;
    });

    const updatedState: DormState = {
      ...state,
      bunks: updatedBunks,
      receipts: [receipt, ...(state.receipts || [])],
    };

    saveState(updatedState);
    return { success: true, receipt };
  }, [state, saveState]);

  const deleteReceipt = useCallback((receiptNumber: string) => {
    const updatedState: DormState = {
      ...state,
      receipts: (state.receipts || []).filter((r) => r.receiptNumber !== receiptNumber),
    };
    saveState(updatedState);
  }, [state, saveState]);

  const resetToDefaults = useCallback(() => {
    saveState(INITIAL_STATE);
  }, [saveState]);

  const stats = useMemo(() => {
    const totalBunks = state.bunks.length;
    const bookedCount = state.bunks.filter((b) => b.status === 'booked').length;
    const maintenanceCount = state.bunks.filter((b) => b.status === 'maintenance').length;
    const availableCount = state.bunks.filter((b) => b.status === 'available').length;
    const occupancyPercent = totalBunks > 0 ? Math.round((bookedCount / totalBunks) * 100) : 0;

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
        roomFinders,
        login,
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
        bookViaWebsite,
        broadcastRoomSearch,
        deleteReceipt,
        stats,
      }}
    >
      {children}
    </DormContext.Provider>
  );
};
