import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Balances, Currency } from '../../shared/types';

interface UserState {
  balances: Balances;
  selectedCurrency: Currency;
  totalProfit: number;
  setBalances: (balances: Balances) => void;
  updateBalance: (currency: Currency, delta: number) => void;
  setSelectedCurrency: (currency: Currency) => void;
  addProfit: (amount: number) => void;
  resetAll: () => void;
}

const DEFAULT_BALANCES: Balances = { BTC: 1000, ETH: 1000, SOL: 1000 };

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      balances: DEFAULT_BALANCES,
      selectedCurrency: 'BTC',
      totalProfit: 0,

      setBalances: (balances) => set({ balances }),

      updateBalance: (currency, delta) =>
        set((state) => ({
          balances: {
            ...state.balances,
            [currency]: Math.max(0, state.balances[currency] + delta),
          },
        })),

      setSelectedCurrency: (currency) => set({ selectedCurrency: currency }),

      addProfit: (amount) =>
        set((state) => ({ totalProfit: state.totalProfit + amount })),

      resetAll: () =>
        set({ balances: DEFAULT_BALANCES, totalProfit: 0 }),
    }),
    {
      name: 'flipcrypt_user',
    }
  )
);
