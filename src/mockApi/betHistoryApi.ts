import { delay } from '../shared/utils';
import type { BetRecord } from '../shared/types';

const STORAGE_KEY = 'flipcrypt_history';
const MAX_HISTORY = 20;

const loadFromStorage = (): BetRecord[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (records: BetRecord[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const betHistoryApi = {
  getHistory: async (): Promise<BetRecord[]> => {
    await delay(100);
    return loadFromStorage();
  },

  addBet: async (record: BetRecord): Promise<BetRecord[]> => {
    await delay(50);
    const current = loadFromStorage();
    const updated = [record, ...current].slice(0, MAX_HISTORY);
    saveToStorage(updated);
    return updated;
  },

  clearHistory: async (): Promise<void> => {
    await delay(100);
    localStorage.removeItem(STORAGE_KEY);
  },
};
