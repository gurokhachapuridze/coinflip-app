export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const formatNumber = (n: number, decimals = 4): string => {
  if (Math.abs(n) >= 1000) return n.toFixed(2);
  return n.toFixed(decimals);
};

export const formatProfit = (n: number): string => {
  const sign = n >= 0 ? '+' : '';
  return `${sign}${formatNumber(n)}`;
};

export const formatTime = (iso: string): string => {
  const date = new Date(iso);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
};

export const CURRENCY_SYMBOLS: Record<string, string> = {
  BTC: '₿',
  ETH: 'Ξ',
  SOL: '◎',
};

export const CURRENCY_COLORS: Record<string, string> = {
  BTC: '#f7931a',
  ETH: '#627eea',
  SOL: '#9945ff',
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
