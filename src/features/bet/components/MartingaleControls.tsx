import React, { memo } from 'react'
import { useBetStore } from '../betStore'

interface Props {
  disabled: boolean
}

export const MartingaleControls = memo(({ disabled }: Props) => {
  const { martingale, setMartingale, betAmount } = useBetStore()

  return (
    <div className={`rounded-xl border transition-all duration-300 overflow-hidden
      ${martingale.enabled ? 'border-casino-amber/40 bg-casino-amber/5' : 'border-casino-border'}
    `}>
      {/* Toggle Header */}
      <div
        className="flex items-center justify-between p-3 cursor-pointer select-none"
        onClick={() => !disabled && setMartingale({ enabled: !martingale.enabled, originalBet: betAmount, currentMultiplier: 1 })}
      >
        <div className="flex items-center gap-2">
          <span className="text-casino-amber text-sm">⚡</span>
          <span className="font-display tracking-widest text-sm text-casino-text">
            MARTINGALE AUTO BET
          </span>
          {martingale.enabled && martingale.currentMultiplier > 1 && (
            <span className="text-xs font-mono text-casino-amber bg-casino-amber/20 px-2 py-0.5 rounded">
              ×{martingale.currentMultiplier}
            </span>
          )}
        </div>
        <div className={`
          w-10 h-5 rounded-full relative transition-all duration-300
          ${martingale.enabled ? 'bg-casino-amber' : 'bg-casino-muted'}
          ${disabled ? 'opacity-50' : ''}
        `}>
          <div className={`
            absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-300
            ${martingale.enabled ? 'left-5' : 'left-0.5'}
          `} />
        </div>
      </div>

      {/* Config */}
      {martingale.enabled && (
        <div className="px-3 pb-3 flex flex-col gap-3 animate-slide-up">
          <p className="text-casino-text-dim text-xs font-mono leading-relaxed">
            On loss: bet doubles. On win: resets to original.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label mb-1.5 block">STOP WIN (+)</label>
              <input
                type="number"
                value={martingale.stopWin}
                onChange={(e) => setMartingale({ stopWin: parseFloat(e.target.value) || 0 })}
                className="input-field w-full text-casino-green"
                min={0}
                disabled={disabled}
              />
            </div>
            <div>
              <label className="label mb-1.5 block">STOP LOSS (−)</label>
              <input
                type="number"
                value={martingale.stopLoss}
                onChange={(e) => setMartingale({ stopLoss: parseFloat(e.target.value) || 0 })}
                className="input-field w-full text-casino-red"
                min={0}
                disabled={disabled}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

MartingaleControls.displayName = 'MartingaleControls'
