import React, { memo } from 'react'
import type { BetResult, Currency } from '../../../shared/types'
import { CURRENCY_COLORS, CURRENCY_SYMBOLS } from '../../../shared/utils'

interface CoinDisplayProps {
  isFlipping: boolean
  lastResult: BetResult | null
  selectedCurrency: Currency
}

export const CoinDisplay = memo(({ isFlipping, lastResult, selectedCurrency }: CoinDisplayProps) => {
  const color = CURRENCY_COLORS[selectedCurrency]
  const symbol = CURRENCY_SYMBOLS[selectedCurrency]

  const getBorderColor = () => {
    if (isFlipping) return color
    if (lastResult === 'win') return '#00e676'
    if (lastResult === 'loss') return '#ff3d57'
    return color
  }

  const getGlowStyle = () => {
    if (isFlipping) return `0 0 30px ${color}60, 0 0 60px ${color}30`
    if (lastResult === 'win') return '0 0 30px rgba(0,230,118,0.5), 0 0 60px rgba(0,230,118,0.2)'
    if (lastResult === 'loss') return '0 0 30px rgba(255,61,87,0.4), 0 0 60px rgba(255,61,87,0.15)'
    return `0 0 20px ${color}40`
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Coin */}
      <div className="coin-wrapper relative">
        <div
          className={`
            w-28 h-28 rounded-full flex items-center justify-center
            border-4 relative transition-all duration-300
            ${isFlipping ? 'coin-spinning' : ''}
          `}
          style={{
            borderColor: getBorderColor(),
            boxShadow: getGlowStyle(),
            background: `radial-gradient(circle at 35% 35%, ${color}30, ${color}08)`,
          }}
        >
          {/* Inner ring */}
          <div
            className="absolute inset-2 rounded-full border opacity-30"
            style={{ borderColor: color }}
          />

          {/* Symbol */}
          <span
            className="font-display text-4xl z-10 transition-all duration-300"
            style={{ color: isFlipping ? color : getBorderColor() }}
          >
            {symbol}
          </span>

          {/* Shine effect */}
          <div
            className="absolute inset-0 rounded-full opacity-20"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
            }}
          />
        </div>

        {/* Outer pulse ring when flipping */}
        {isFlipping && (
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ border: `2px solid ${color}` }}
          />
        )}
      </div>

      {/* Result label */}
      <div className="h-9 flex items-center justify-center">
        {isFlipping ? (
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-casino-gold animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-casino-gold animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-casino-gold animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        ) : lastResult ? (
          <div
            className={`
              font-display text-3xl tracking-widest px-6 py-1 rounded-lg
              ${lastResult === 'win'
                ? 'text-casino-green animate-bounce-win'
                : 'text-casino-red animate-shake-loss'
              }
            `}
          >
            {lastResult === 'win' ? '◆ WIN ◆' : '✕ LOSS ✕'}
          </div>
        ) : (
          <span className="text-casino-text-dim text-sm font-mono tracking-widest">
            PLACE YOUR BET
          </span>
        )}
      </div>
    </div>
  )
})

CoinDisplay.displayName = 'CoinDisplay'
