import { create } from 'zustand';
import type { User, Property } from '../types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  properties: Property[];
  selectedFilters: {
    location: string[];
    type: string[];
    budget: [number, number];
    squadReady: boolean;
  };
  setUser: (user: User | null) => void;
  setProperties: (properties: Property[]) => void;
  updateFilters: (filters: Partial<AppState['selectedFilters']>) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  location: [],
  type: [],
  budget: [1000, 100000] as [number, number],
  squadReady: false,
};

export const useStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  properties: [],
  selectedFilters: defaultFilters,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setProperties: (properties) => set({ properties }),
  updateFilters: (filters) =>
    set((state) => ({
      selectedFilters: { ...state.selectedFilters, ...filters },
    })),
  resetFilters: () => set({ selectedFilters: defaultFilters }),
}));
