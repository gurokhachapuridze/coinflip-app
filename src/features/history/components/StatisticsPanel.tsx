import React, { memo } from 'react'
import { useBetHistory } from '../hooks/useBetHistory'
import { formatNumber, formatProfit } from '../../../shared/utils'

export const StatisticsPanel = memo(() => {
  const { statistics } = useBetHistory()
  const { totalBets, wins, losses, winRatio, biggestWin, biggestLoss, totalProfit } = statistics

  const winPct = totalBets > 0 ? (winRatio * 100).toFixed(1) : '0.0'
  const lossPct = totalBets > 0 ? ((1 - winRatio) * 100).toFixed(1) : '0.0'

  return (
    <div className="card p-5">
      <h2 className="font-display text-2xl tracking-widest text-casino-gold mb-4">STATS</h2>

      {/* Win/Loss bar */}
      {totalBets > 0 && (
        <div className="mb-4">
          <div className="flex justify-between text-xs font-mono mb-1.5">
            <span className="text-casino-green">{wins}W ({winPct}%)</span>
            <span className="text-casino-red">{losses}L ({lossPct}%)</span>
          </div>
          <div className="h-2 bg-casino-border rounded-full overflow-hidden flex">
            <div
              className="h-full bg-casino-green transition-all duration-700"
              style={{ width: `${winRatio * 100}%`, boxShadow: '0 0 8px rgba(0,230,118,0.5)' }}
            />
            <div
              className="h-full bg-casino-red flex-1 transition-all duration-700"
              style={{ boxShadow: '0 0 8px rgba(255,61,87,0.3)' }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <StatItem label="TOTAL BETS" value={totalBets.toString()} />
        <StatItem
          label="TOTAL P/L"
          value={formatProfit(totalProfit)}
          valueClass={totalProfit >= 0 ? 'text-casino-green' : 'text-casino-red'}
        />
        <StatItem
          label="BIGGEST WIN"
          value={`+${formatNumber(biggestWin)}`}
          valueClass="text-casino-green"
        />
        <StatItem
          label="BIGGEST LOSS"
          value={biggestLoss > 0 ? `-${formatNumber(biggestLoss)}` : '—'}
          valueClass="text-casino-red"
        />
      </div>

      {totalBets === 0 && (
        <p className="text-center text-casino-text-dim text-sm font-mono mt-2">
          No bets yet
        </p>
      )}
    </div>
  )
})

const StatItem = memo(({ label, value, valueClass = 'text-casino-text' }: {
  label: string
  value: string
  valueClass?: string
}) => (
  <div className="bg-casino-dark rounded-lg p-3 border border-casino-border/50">
    <div className="label mb-1">{label}</div>
    <div className={`font-mono text-sm font-semibold ${valueClass}`}>{value}</div>
  </div>
))

StatItem.displayName = 'StatItem'
StatisticsPanel.displayName = 'StatisticsPanel'
