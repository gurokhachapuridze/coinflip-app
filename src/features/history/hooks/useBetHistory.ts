import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { betHistoryApi } from '../../../mockApi/betHistoryApi';
import type { BetRecord, Statistics } from '../../../shared/types';

export const HISTORY_QUERY_KEY = ['betHistory'];

export function useBetHistory() {
  const queryClient = useQueryClient();

  const { data: history = [], isLoading } = useQuery({
    queryKey: HISTORY_QUERY_KEY,
    queryFn: betHistoryApi.getHistory,
    staleTime: 0,
  });

  const { mutateAsync: addBet } = useMutation({
    mutationFn: betHistoryApi.addBet,
    onMutate: async (newRecord: BetRecord) => {
      await queryClient.cancelQueries({ queryKey: HISTORY_QUERY_KEY });
      const previous = queryClient.getQueryData<BetRecord[]>(HISTORY_QUERY_KEY);
      queryClient.setQueryData<BetRecord[]>(HISTORY_QUERY_KEY, (old = []) =>
        [newRecord, ...old].slice(0, 20)
      );
      return { previous };
    },
    onError: (_err, _newRecord, context) => {
      if (context?.previous) {
        queryClient.setQueryData(HISTORY_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
    },
  });

  const { mutateAsync: clearHistory } = useMutation({
    mutationFn: betHistoryApi.clearHistory,
    onSuccess: () => {
      queryClient.setQueryData(HISTORY_QUERY_KEY, []);
    },
  });

  const statistics = useMemo<Statistics>(() => {
    if (!history.length) {
      return {
        totalBets: 0,
        wins: 0,
        losses: 0,
        winRatio: 0,
        biggestWin: 0,
        biggestLoss: 0,
        totalProfit: 0,
      };
    }

    const wins = history.filter((b) => b.result === 'win').length;
    const losses = history.length - wins;
    const profits = history.map((b) => b.profit);
    const biggestWin = Math.max(...profits.filter((p) => p > 0), 0);
    const biggestLoss = Math.abs(Math.min(...profits.filter((p) => p < 0), 0));
    const totalProfit = profits.reduce((sum, p) => sum + p, 0);

    return {
      totalBets: history.length,
      wins,
      losses,
      winRatio: wins / history.length,
      biggestWin,
      biggestLoss,
      totalProfit,
    };
  }, [history]);

  return {
    history,
    isLoading,
    addBet,
    clearHistory,
    statistics,
  };
}
