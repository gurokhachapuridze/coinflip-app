import React, { memo, useCallback, useState } from 'react'
import { useBetStore } from '../betStore'
import { useUserStore } from '../../user/userStore'
import { useBetSimulation } from '../hooks/useBetSimulation'
import { CurrencySelector } from './CurrencySelector'
import { CoinDisplay } from './CoinDisplay'
import { MartingaleControls } from './MartingaleControls'
import { formatNumber, formatProfit, CURRENCY_SYMBOLS } from '../../../shared/utils'

export const BetPanel = memo(() => {
  const { betAmount, setBetAmount, isFlipping, lastResult, lastProfit, martingale, sessionProfit } = useBetStore()
  const { selectedCurrency, balances } = useUserStore()
  const { executeBet, startAutoBet, stopAutoBet, isPending, autoBetting } = useBetSimulation()
  const [inputError, setInputError] = useState('')

  const currentBalance = balances[selectedCurrency]
  const symbol = CURRENCY_SYMBOLS[selectedCurrency]

  const handleBetAmountChange = useCallback((val: string) => {
    const num = parseFloat(val)
    setInputError('')
    if (val === '') {
      setBetAmount(0)
      return
    }
    if (isNaN(num) || num <= 0) {
      setInputError('Enter a valid amount')
      return
    }
    if (num > currentBalance) {
      setInputError('Insufficient balance')
    }
    setBetAmount(num)
  }, [currentBalance, setBetAmount])

  const handleQuickBet = useCallback((fraction: number) => {
    const amount = parseFloat((currentBalance * fraction).toFixed(4))
    setBetAmount(amount)
    setInputError('')
  }, [currentBalance, setBetAmount])

  const canBet = !isFlipping && !isPending && betAmount > 0 && betAmount <= currentBalance && !autoBetting

  return (
    <div className="card p-5 flex flex-col gap-5 scanlines relative">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl tracking-widest text-casino-gold">FLIP</h2>
        <div className="flex flex-col items-end">
          <span className="label">SESSION P/L</span>
          <span className={`font-mono font-semibold text-sm ${sessionProfit >= 0 ? 'text-casino-green' : 'text-casino-red'}`}>
            {formatProfit(sessionProfit)} {symbol}
          </span>
        </div>
      </div>

      {/* Currency Selection */}
      <div>
        <span className="label mb-2 block">SELECT CURRENCY</span>
        <CurrencySelector />
      </div>

      {/* Coin Display */}
      <div className={`flex justify-center py-2 rounded-xl transition-all duration-500
        ${lastResult === 'win' ? 'result-win' : ''}
        ${lastResult === 'loss' ? 'result-loss' : ''}
      `}>
        <CoinDisplay
          isFlipping={isFlipping || isPending}
          lastResult={lastResult}
          selectedCurrency={selectedCurrency}
        />
      </div>

      {/* Last profit indicator */}
      {lastResult && !isFlipping && (
        <div className={`text-center font-mono text-sm animate-slide-up
          ${lastResult === 'win' ? 'text-casino-green' : 'text-casino-red'}
        `}>
          {lastResult === 'win' ? '▲' : '▼'} {formatProfit(lastProfit)} {symbol}
        </div>
      )}

      {/* Bet Amount */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="label">BET AMOUNT</span>
          <span className="font-mono text-xs text-casino-text-dim">
            BAL: {formatNumber(currentBalance)} {symbol}
          </span>
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-casino-text-dim font-mono text-sm">
            {symbol}
          </span>
          <input
            type="number"
            value={betAmount || ''}
            onChange={(e) => handleBetAmountChange(e.target.value)}
            placeholder="0.0000"
            className="input-field w-full pl-8"
            disabled={isFlipping || isPending || autoBetting}
            min={0}
            step={0.0001}
          />
        </div>
        {inputError && (
          <p className="text-casino-red text-xs mt-1 font-mono">{inputError}</p>
        )}

        {/* Quick bet buttons */}
        <div className="flex gap-1.5 mt-2">
          {[['½', 0.5], ['¼', 0.25], ['2×', 2], ['MAX', 1]].map(([label, factor]) => (
            <button
              key={label}
              onClick={() => {
                if (label === '2×') {
                  setBetAmount(Math.min(betAmount * 2, currentBalance))
                } else {
                  handleQuickBet(factor as number)
                }
              }}
              className="btn-ghost flex-1 text-xs py-1.5"
              disabled={isFlipping || isPending || autoBetting}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Martingale */}
      <MartingaleControls disabled={isFlipping || isPending || autoBetting} />

      {/* Action Buttons */}
      <div className="flex flex-col gap-2">
        <button
          onClick={executeBet}
          disabled={!canBet}
          className="btn-primary w-full"
        >
          {isFlipping || isPending ? 'FLIPPING...' : 'FLIP COIN'}
        </button>

        {martingale.enabled && (
          autoBetting ? (
            <button
              onClick={stopAutoBet}
              className="w-full border border-casino-red text-casino-red font-display tracking-widest text-lg px-6 py-3 rounded-lg hover:bg-casino-red/10 transition-all duration-150"
            >
              STOP AUTO BET
            </button>
          ) : (
            <button
              onClick={startAutoBet}
              disabled={!canBet}
              className="w-full border border-casino-amber text-casino-amber font-display tracking-widest text-lg px-6 py-3 rounded-lg hover:bg-casino-amber/10 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              START AUTO BET
            </button>
          )
        )}
      </div>
    </div>
  )
})

BetPanel.displayName = 'BetPanel'
