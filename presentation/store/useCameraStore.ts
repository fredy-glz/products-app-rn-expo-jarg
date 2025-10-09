import { create } from "zustand";

interface TemporalCameraStoreState {
  selectedImages: string[];

  addSelectedImages: (image: string) => void;
  clearImages: () => void;
}

export const useCameraStore = create<TemporalCameraStoreState>()((set) => ({
  selectedImages: [],

  addSelectedImages: (image: string) => {
    set((state) => ({ selectedImages: [...state.selectedImages, image] }));
  },

  clearImages: () => set({ selectedImages: [] }),
}));
