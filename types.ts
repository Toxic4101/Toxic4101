export interface User {
  name: string;
  token: string; // A real app would use a JWT or session token for auth
  walletBalance: number; // Single balance in USD
  lastBonusClaimed?: string; // ISO 8601 format
  isLive?: boolean;
}

export interface GameDetails {
  id: string;
  title: string;
  description: string;
  component: React.FC<any>;
}

export interface GameIdea {
  title: string;
  genre: string;
  gameplay: string;
  monetization: string;
}

export type View = 'games' | 'generator' | 'wallet' | 'analytics' | 'admin';

export type Modal = 'withdraw' | 'status' | 'source' | 'deployment';

export interface Transaction {
  id: string;
  type: 'earn' | 'spend' | 'withdraw' | 'bonus';
  amount: number;
  description: string;
  timestamp: string; // ISO 8601 format
}

export interface AppConfig {
    studioTycoon: {
        baseEarning: number;
        baseCost: number;
        costMultiplier: number;
    },
    dailyBonus: {
        amount: number;
    }
}

export interface BonusStatus {
    isAvailable: boolean;
    cooldownEnds?: string; // ISO string for when the next bonus is available
    bonusAmount: number;
}