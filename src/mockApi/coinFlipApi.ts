import { delay, generateId } from '../shared/utils';
import type { Currency, CoinFlipResponse } from '../shared/types';

export const coinFlipApi = {
  flip: async (betAmount: number, selectedCrypto: Currency): Promise<CoinFlipResponse> => {
    const responseTime = Math.floor(Math.random() * 2700) + 300;
    await delay(responseTime);

    const isWin = Math.random() >= 0.5;

    return {
      result: isWin ? 'win' : 'loss',
      multiplier: 2,
      isWin,
      payout: isWin ? betAmount * 2 : 0,
      selectedCrypto,
      timestamp: new Date().toISOString(),
    };
  },
};
