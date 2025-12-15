export interface Property {
  id: string;
  title: string;
  location: string;
  type: "Villa" | "Hotel" | "Apartment";
  pricePerShare: number;
  totalValuation: number;
  fundedPercentage: number;
  apy: number;
  images: string[];
  squadReady: boolean;
  occupancy?: number;
  sellingFast?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  portfolioValue: number;
  badges: string[];
  squadId?: string;
}

export interface WaitlistEntry {
  name: string;
  email: string;
  dreamLocation: string;
  referralCode?: string;
}
