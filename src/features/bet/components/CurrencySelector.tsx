import React, { memo } from 'react'
import { useUserStore } from '../../user/userStore'
import { CURRENCY_COLORS, CURRENCY_SYMBOLS, formatNumber } from '../../../shared/utils'
import type { Currency } from '../../../shared/types'

const CURRENCIES: Currency[] = ['BTC', 'ETH', 'SOL']

export const CurrencySelector = memo(() => {
  const { selectedCurrency, setSelectedCurrency, balances } = useUserStore()

  return (
    <div className="flex gap-2">
      {CURRENCIES.map((c) => {
        const isSelected = selectedCurrency === c
        const color = CURRENCY_COLORS[c]
        return (
          <button
            key={c}
            onClick={() => setSelectedCurrency(c)}
            className={`
              flex-1 flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-200
              ${isSelected
                ? 'border-current bg-current/10'
                : 'border-casino-border bg-casino-dark hover:border-casino-muted'
              }
            `}
            style={isSelected ? { color, borderColor: color } : {}}
          >
            <span className="text-xl" style={{ color: isSelected ? color : '#6b6b8a' }}>
              {CURRENCY_SYMBOLS[c]}
            </span>
            <span className={`font-display tracking-widest text-sm ${isSelected ? '' : 'text-casino-text-dim'}`}>
              {c}
            </span>
            <span className="font-mono text-xs text-casino-text-dim">
              {formatNumber(balances[c], 2)}
            </span>
          </button>
        )
      })}
    </div>
  )
})

CurrencySelector.displayName = 'CurrencySelector'
