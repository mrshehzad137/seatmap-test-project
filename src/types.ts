// TypeScript types for the seating map application

export type SeatStatus = 'available' | 'reserved' | 'sold' | 'held';

export interface Seat {
  id: string;
  col: number;
  x: number;
  y: number;
  priceTier: number;
  status: SeatStatus;
}

export interface Row {
  index: number;
  seats: Seat[];
}

export interface Section {
  id: string;
  label: string;
  transform: {
    x: number;
    y: number;
    scale: number;
  };
  rows: Row[];
}

export interface Venue {
  venueId: string;
  name: string;
  map: {
    width: number;
    height: number;
  };
  sections: Section[];
}

export interface PriceTierConfig {
  tier: number;
  price: number;
  label: string;
}

// Mock pricing configuration
export const PRICE_TIERS: PriceTierConfig[] = [
  { tier: 1, price: 50, label: 'Premium' },
  { tier: 2, price: 75, label: 'VIP' },
  { tier: 3, price: 100, label: 'Platinum' },
  { tier: 4, price: 35, label: 'Standard' },
];

export const getPriceForTier = (tier: number): number => {
  const config = PRICE_TIERS.find(t => t.tier === tier);
  return config?.price ?? 50;
};

export const getLabelForTier = (tier: number): string => {
  const config = PRICE_TIERS.find(t => t.tier === tier);
  return config?.label ?? 'Standard';
};
