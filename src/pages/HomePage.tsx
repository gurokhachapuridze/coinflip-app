import React from 'react'
import { BetPanel } from '../features/bet/components/BetPanel'
import { BalanceDisplay } from '../features/user/components/BalanceDisplay'
import { StatisticsPanel } from '../features/history/components/StatisticsPanel'
import { BetHistoryTable } from '../features/history/components/BetHistoryTable'

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-casino-black noise-overlay">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[30%] w-[600px] h-[400px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(ellipse, #f5c518, transparent)' }} />
        <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[300px] rounded-full opacity-4"
          style={{ background: 'radial-gradient(ellipse, #7c3aed, transparent)' }} />
      </div>

      {/* Header */}
      <header className="relative border-b border-casino-border/50 bg-casino-dark/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-casino-gold flex items-center justify-center text-casino-black text-sm font-bold">
              ◈
            </div>
            <span className="font-display text-xl tracking-[0.3em] text-casino-gold">FLIPCRYPT</span>
            <span className="hidden sm:block text-casino-text-dim text-xs font-mono border border-casino-border px-2 py-0.5 rounded">
              50/50 SIMULATOR
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-casino-green animate-pulse" />
            <span className="text-casino-text-dim text-xs font-mono">LIVE</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* Left column — Bet Panel */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <BetPanel />
          </div>

          {/* Right column — Balance, Stats, History */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Top row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <BalanceDisplay />
              <StatisticsPanel />
            </div>

            {/* History */}
            <BetHistoryTable />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-casino-border/30 mt-8 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span className="text-casino-text-dim text-xs font-mono">
            FLIPCRYPT v1.0.0 — SIMULATION ONLY
          </span>
          <span className="text-casino-text-dim text-xs font-mono">
            50% WIN PROBABILITY
          </span>
        </div>
      </footer>
    </div>
  )
}
