import { create } from "zustand";
import axios from "axios";

interface TrackerData {
  id?: string;
  date: string;
  puasa: boolean;
  subuh: boolean;
  dzuhur: boolean;
  ashar: boolean;
  maghrib: boolean;
  isya: boolean;
  tarawih: boolean;
  tahajud: boolean;
  witir: boolean;
  dhuha: boolean;
  sedekah: number;
  dzikirPagi: boolean;
  dzikirPetang: boolean;
  ayatRead: number;
  customItems?: any;
}

interface TrackerState {
  currentTracker: TrackerData | null;
  loading: boolean;
  setTracker: (data: TrackerData) => void;
  updateField: (field: keyof TrackerData, value: any) => void;
  fetchTracker: (date: string) => Promise<void>;
  saveTracker: () => Promise<void>;
}

export const useTrackerStore = create<TrackerState>((set, get) => ({
  currentTracker: null,
  loading: false,
  setTracker: (data) => set({ currentTracker: data }),
  updateField: (field, value) => {
    const { currentTracker } = get();
    if (currentTracker) {
      set({ currentTracker: { ...currentTracker, [field]: value } });
      // In a real implementation, we would debounced save here
    }
  },
  fetchTracker: async (date) => {
    set({ loading: true });
    try {
      const { data } = await axios.get(`/api/tracker?date=${date}`);
      set({ currentTracker: data, loading: false });
    } catch (error) {
      console.error("Failed to fetch tracker", error);
      set({ loading: false });
    }
  },
  saveTracker: async () => {
    const { currentTracker } = get();
    if (!currentTracker) return;
    set({ loading: true });
    try {
      await axios.post("/api/tracker", currentTracker);
    } catch (error) {
      console.error("Failed to save tracker", error);
    } finally {
      set({ loading: false });
    }
  },
}));
