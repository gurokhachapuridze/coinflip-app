export type Currency = 'BTC' | 'ETH' | 'SOL';

export type BetResult = 'win' | 'loss';

export interface BetRecord {
  id: string;
  currency: Currency;
  amount: number;
  result: BetResult;
  profit: number;
  balanceAfter: number;
  timestamp: string;
}

export interface CoinFlipResponse {
  result: BetResult;
  multiplier: 2;
  isWin: boolean;
  payout: number;
  selectedCrypto: Currency;
  timestamp: string;
}

export interface Balances {
  BTC: number;
  ETH: number;
  SOL: number;
}

export interface MartingaleConfig {
  enabled: boolean;
  originalBet: number;
  currentMultiplier: number;
  stopWin: number;
  stopLoss: number;
}

export interface Statistics {
  totalBets: number;
  wins: number;
  losses: number;
  winRatio: number;
  biggestWin: number;
  biggestLoss: number;
  totalProfit: number;
}
