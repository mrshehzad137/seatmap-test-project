import { create } from 'zustand';
import type { StateCreator } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Venue, Seat } from './types';

interface SeatingState {
  venue: Venue | null;
  selectedSeats: Seat[];
  focusedSeat: Seat | null;
  setVenue: (venue: Venue) => void;
  toggleSeatSelection: (seat: Seat) => void;
  setFocusedSeat: (seat: Seat | null) => void;
  clearSelection: () => void;
  getSubtotal: () => number;
}

const MAX_SEATS = 8;

const createSeatingSlice: StateCreator<SeatingState> = (set, get) => ({
  venue: null,
  selectedSeats: [],
  focusedSeat: null,

  setVenue: (venue) => set({ venue }),

  toggleSeatSelection: (seat) => {
    const { selectedSeats } = get();
    
    // Check if seat is already selected
    const isSelected = selectedSeats.some(s => s.id === seat.id);
    
    if (isSelected) {
      // Remove seat from selection
      set({
        selectedSeats: selectedSeats.filter(s => s.id !== seat.id),
      });
    } else {
      // Only allow selection if seat is available and under max limit
      if (seat.status === 'available' && selectedSeats.length < MAX_SEATS) {
        set({
          selectedSeats: [...selectedSeats, seat],
        });
      }
    }
  },

  setFocusedSeat: (seat) => set({ focusedSeat: seat }),

  clearSelection: () => set({ selectedSeats: [] }),

  getSubtotal: () => {
    const { selectedSeats } = get();
    return selectedSeats.reduce((total, seat) => {
      // Import getPriceForTier inline to avoid circular dependency
      const PRICE_TIERS = [
        { tier: 1, price: 50 },
        { tier: 2, price: 75 },
        { tier: 3, price: 100 },
        { tier: 4, price: 35 },
      ];
      const price = PRICE_TIERS.find(t => t.tier === seat.priceTier)?.price ?? 50;
      return total + price;
    }, 0);
  },
});

export const useSeatingStore = create<SeatingState>()(
  persist(
    createSeatingSlice,
    {
      name: 'seating-selection',
      partialize: (state) => ({ selectedSeats: state.selectedSeats }),
    }
  ) as any
);

interface ThemeState {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const createThemeSlice: StateCreator<ThemeState> = (set) => ({
  theme: 'dark', // Default to dark
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
});

export const useThemeStore = create<ThemeState>()(
  persist(
    createThemeSlice,
    {
      name: 'theme-preference',
    }
  ) as any
);
