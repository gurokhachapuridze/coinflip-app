import { delay } from '../shared/utils';
import type { Balances } from '../shared/types';

const STORAGE_KEY = 'flipcrypt_balances';

const DEFAULT_BALANCES: Balances = {
  BTC: 1000,
  ETH: 1000,
  SOL: 1000,
};

export const userApi = {
  getBalances: async (): Promise<Balances> => {
    await delay(150);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_BALANCES;
    } catch {
      return DEFAULT_BALANCES;
    }
  },

  updateBalances: async (balances: Balances): Promise<Balances> => {
    await delay(50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(balances));
    return balances;
  },

  resetBalances: async (): Promise<Balances> => {
    await delay(100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BALANCES));
    return DEFAULT_BALANCES;
  },
};
