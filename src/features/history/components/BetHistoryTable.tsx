import React, { memo, useState, useMemo, useCallback } from 'react'
import { useBetHistory } from '../hooks/useBetHistory'
import { useDebounce } from '../../../shared/hooks/useDebounce'
import { formatNumber, formatProfit, formatTime, CURRENCY_COLORS, CURRENCY_SYMBOLS } from '../../../shared/utils'
import type { BetResult } from '../../../shared/types'

type FilterResult = 'all' | BetResult

export const BetHistoryTable = memo(() => {
  const { history, isLoading, clearHistory } = useBetHistory()
  const [resultFilter, setResultFilter] = useState<FilterResult>('all')
  const [minAmount, setMinAmount] = useState('')
  const [maxAmount, setMaxAmount] = useState('')

  const debouncedMin = useDebounce(minAmount, 300)
  const debouncedMax = useDebounce(maxAmount, 300)

  const filtered = useMemo(() => {
    return history.filter((b) => {
      if (resultFilter !== 'all' && b.result !== resultFilter) return false
      const min = parseFloat(debouncedMin)
      const max = parseFloat(debouncedMax)
      if (!isNaN(min) && b.amount < min) return false
      if (!isNaN(max) && b.amount > max) return false
      return true
    })
  }, [history, resultFilter, debouncedMin, debouncedMax])

  const handleClear = useCallback(() => {
    if (confirm('Clear all bet history?')) clearHistory()
  }, [clearHistory])

  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl tracking-widest text-casino-gold">HISTORY</h2>
        {history.length > 0 && (
          <button onClick={handleClear} className="btn-ghost text-xs py-1.5 px-3 text-casino-red border-casino-red/40 hover:border-casino-red">
            CLEAR
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {/* Result filter */}
        <div className="flex gap-1">
          {(['all', 'win', 'loss'] as FilterResult[]).map((f) => (
            <button
              key={f}
              onClick={() => setResultFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-display tracking-widest transition-all duration-150
                ${resultFilter === f
                  ? f === 'win' ? 'bg-casino-green/20 text-casino-green border border-casino-green/40'
                    : f === 'loss' ? 'bg-casino-red/20 text-casino-red border border-casino-red/40'
                    : 'bg-casino-gold/20 text-casino-gold border border-casino-gold/40'
                  : 'border border-casino-border text-casino-text-dim hover:border-casino-muted'
                }
              `}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Amount range */}
        <div className="flex items-center gap-1.5 ml-auto">
          <input
            type="number"
            placeholder="MIN"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="input-field w-20 text-xs py-1.5 px-2"
          />
          <span className="text-casino-text-dim text-xs">—</span>
          <input
            type="number"
            placeholder="MAX"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="input-field w-20 text-xs py-1.5 px-2"
          />
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="text-center py-8 text-casino-text-dim font-mono text-sm">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10">
          <div className="text-4xl mb-3">⚄</div>
          <p className="text-casino-text-dim text-sm font-mono">
            {history.length === 0 ? 'No bets yet. Place your first flip!' : 'No results match filters'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-casino-border">
                {['CURRENCY', 'AMOUNT', 'RESULT', 'PROFIT', 'TIME'].map((h) => (
                  <th key={h} className="label pb-2 text-left pr-3 last:pr-0">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((bet, i) => {
                const color = CURRENCY_COLORS[bet.currency]
                return (
                  <tr
                    key={bet.id}
                    className="border-b border-casino-border/30 hover:bg-casino-border/20 transition-colors duration-100 animate-fade-in"
                    style={{ animationDelay: `${i * 20}ms` }}
                  >
                    <td className="py-2.5 pr-3">
                      <span className="font-mono font-semibold" style={{ color }}>
                        {CURRENCY_SYMBOLS[bet.currency]} {bet.currency}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-casino-text">
                      {formatNumber(bet.amount, 4)}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className={`px-2 py-0.5 rounded font-display tracking-wider text-xs
                        ${bet.result === 'win'
                          ? 'bg-casino-green/15 text-casino-green'
                          : 'bg-casino-red/15 text-casino-red'
                        }
                      `}>
                        {bet.result.toUpperCase()}
                      </span>
                    </td>
                    <td className={`py-2.5 pr-3 font-mono font-semibold
                      ${bet.profit >= 0 ? 'text-casino-green' : 'text-casino-red'}
                    `}>
                      {formatProfit(bet.profit)}
                    </td>
                    <td className="py-2.5 font-mono text-casino-text-dim">
                      {formatTime(bet.timestamp)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {history.length > 0 && (
        <p className="text-casino-text-dim text-xs font-mono text-right">
          Showing {filtered.length} of {history.length} (last 20 stored)
        </p>
      )}
    </div>
  )
})

BetHistoryTable.displayName = 'BetHistoryTable'
