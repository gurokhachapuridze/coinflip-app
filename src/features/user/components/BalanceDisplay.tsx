import React, { memo } from 'react'
import { useUserStore } from '../../user/userStore'
import { formatNumber, CURRENCY_COLORS, CURRENCY_SYMBOLS } from '../../../shared/utils'
import type { Currency } from '../../../shared/types'

const CURRENCIES: Currency[] = ['BTC', 'ETH', 'SOL']

export const BalanceDisplay = memo(() => {
  const { balances, selectedCurrency, resetAll } = useUserStore()

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl tracking-widest text-casino-gold">VAULT</h2>
        <button
          onClick={() => {
            if (confirm('Reset all balances to 1000?')) resetAll()
          }}
          className="btn-ghost text-xs py-1.5 px-3"
        >
          RESET
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {CURRENCIES.map((c) => {
          const isSelected = selectedCurrency === c
          const color = CURRENCY_COLORS[c]
          const pct = Math.min((balances[c] / 2000) * 100, 100)

          return (
            <div key={c} className={`rounded-lg p-3 border transition-all duration-300
              ${isSelected ? 'border-current/40 bg-current/5' : 'border-casino-border/50 bg-casino-dark/50'}
            `}
              style={isSelected ? { borderColor: `${color}60`, backgroundColor: `${color}08` } : {}}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg" style={{ color }}>{CURRENCY_SYMBOLS[c]}</span>
                  <span className={`font-display tracking-widest text-sm ${isSelected ? '' : 'text-casino-text-dim'}`}>
                    {c}
                  </span>
                  {isSelected && (
                    <span className="text-xs bg-casino-gold/20 text-casino-gold px-1.5 py-0.5 rounded font-mono">
                      ACTIVE
                    </span>
                  )}
                </div>
                <span className="font-mono text-sm" style={{ color: isSelected ? color : undefined }}>
                  {formatNumber(balances[c], 4)}
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-casino-border rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}80`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
})

BalanceDisplay.displayName = 'BalanceDisplay'
