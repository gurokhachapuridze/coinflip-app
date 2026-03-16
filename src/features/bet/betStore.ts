import { create } from 'zustand';
import type { BetResult, MartingaleConfig } from '../../shared/types';

interface BetState {
  betAmount: number;
  isFlipping: boolean;
  lastResult: BetResult | null;
  lastProfit: number;
  martingale: MartingaleConfig;
  autoBetting: boolean;
  sessionProfit: number;

  setBetAmount: (amount: number) => void;
  setIsFlipping: (val: boolean) => void;
  setLastResult: (result: BetResult, profit: number) => void;
  setMartingale: (config: Partial<MartingaleConfig>) => void;
  setAutoBetting: (val: boolean) => void;
  applyMartingale: (result: BetResult) => void;
  addSessionProfit: (amount: number) => void;
  resetSession: () => void;
}

export const useBetStore = create<BetState>()((set, get) => ({
  betAmount: 10,
  isFlipping: false,
  lastResult: null,
  lastProfit: 0,
  autoBetting: false,
  sessionProfit: 0,

  martingale: {
    enabled: false,
    originalBet: 10,
    currentMultiplier: 1,
    stopWin: 200,
    stopLoss: 200,
  },

  setBetAmount: (amount) =>
    set({ betAmount: amount }),

  setIsFlipping: (val) => set({ isFlipping: val }),

  setLastResult: (result, profit) =>
    set({ lastResult: result, lastProfit: profit }),

  setMartingale: (config) =>
    set((state) => ({
      martingale: { ...state.martingale, ...config },
    })),

  setAutoBetting: (val) => set({ autoBetting: val }),

  applyMartingale: (result) => {
    const { martingale, betAmount } = get();
    if (!martingale.enabled) return;

    if (result === 'loss') {
      const newAmount = betAmount * 2;
      set({
        betAmount: newAmount,
        martingale: {
          ...martingale,
          currentMultiplier: martingale.currentMultiplier * 2,
        },
      });
    } else {
      set({
        betAmount: martingale.originalBet,
        martingale: {
          ...martingale,
          currentMultiplier: 1,
        },
      });
    }
  },

  addSessionProfit: (amount) =>
    set((state) => ({ sessionProfit: state.sessionProfit + amount })),

  resetSession: () =>
    set({ sessionProfit: 0, lastResult: null, lastProfit: 0 }),
}));
