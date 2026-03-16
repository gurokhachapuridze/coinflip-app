import { useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { coinFlipApi } from '../../../mockApi/coinFlipApi';
import { useBetStore } from '../betStore';
import { useUserStore } from '../../user/userStore';
import { useBetHistory } from '../../history/hooks/useBetHistory';
import { generateId } from '../../../shared/utils';
import type { BetRecord } from '../../../shared/types';

export function useBetSimulation() {
  const {
    betAmount,
    martingale,
    setIsFlipping,
    setLastResult,
    setMartingale,
    applyMartingale,
    addSessionProfit,
    autoBetting,
    setAutoBetting,
    sessionProfit,
  } = useBetStore();

  const { selectedCurrency, balances, updateBalance } = useUserStore();
  const { addBet } = useBetHistory();
  const autoRef = useRef(false);

  const { mutateAsync: flip, isPending } = useMutation({
    mutationFn: () => coinFlipApi.flip(betAmount, selectedCurrency),
  });

  const executeBet = useCallback(async () => {
    const currentBalance = balances[selectedCurrency];

    if (betAmount <= 0 || betAmount > currentBalance) return;

    setIsFlipping(true);

    try {
      const response = await flip();
      const profit = response.isWin ? betAmount : -betAmount;

      updateBalance(selectedCurrency, profit);
      addSessionProfit(profit);
      setLastResult(response.result, profit);

      const record: BetRecord = {
        id: generateId(),
        currency: selectedCurrency,
        amount: betAmount,
        result: response.result,
        profit,
        balanceAfter: currentBalance + profit,
        timestamp: response.timestamp,
      };

      await addBet(record);

      if (martingale.enabled) {
        applyMartingale(response.result);
      }

      // Check stop conditions for auto betting
      if (autoRef.current && martingale.enabled) {
        const newSessionProfit = sessionProfit + profit;
        if (
          newSessionProfit >= martingale.stopWin ||
          newSessionProfit <= -martingale.stopLoss
        ) {
          autoRef.current = false;
          setAutoBetting(false);
        }
      }
    } finally {
      setIsFlipping(false);
    }
  }, [
    betAmount,
    balances,
    selectedCurrency,
    flip,
    updateBalance,
    addSessionProfit,
    setLastResult,
    addBet,
    martingale,
    applyMartingale,
    sessionProfit,
    setAutoBetting,
    setIsFlipping,
  ]);

  const startAutoBet = useCallback(() => {
    autoRef.current = true;
    setAutoBetting(true);
    setMartingale({ originalBet: betAmount, currentMultiplier: 1 });

    const run = async () => {
      while (autoRef.current) {
        const bal = useUserStore.getState().balances[selectedCurrency];
        const amt = useBetStore.getState().betAmount;
        if (bal <= 0 || amt > bal) {
          autoRef.current = false;
          setAutoBetting(false);
          break;
        }
        await executeBet();
        if (!autoRef.current) break;
        await new Promise((r) => setTimeout(r, 200));
      }
    };

    run();
  }, [betAmount, selectedCurrency, executeBet, setAutoBetting, setMartingale]);

  const stopAutoBet = useCallback(() => {
    autoRef.current = false;
    setAutoBetting(false);
  }, [setAutoBetting]);

  return {
    executeBet,
    startAutoBet,
    stopAutoBet,
    isPending,
    autoBetting,
  };
}
