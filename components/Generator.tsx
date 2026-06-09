'use client'

import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import NicknameCard from './NicknameCard'
import { STYLES } from '@/lib/wordlist'
import { PLATFORMS } from '@/lib/platforms'
import { generateBatch } from '@/lib/wordlist'
import { cn } from '@/lib/cn'

const STYLE_LABELS: Record<string, string> = {
  cute:     'cute 🌸',
  techy:    'techy ⚡',
  error:    'error 404',
  soft:     'soft ☁',
  chaos:    'chaos ✖',
  terminal: 'terminal $',
}

const QUANTITIES = [9, 12, 18, 24]

export default function Generator() {
  const [selectedPlatform, setSelectedPlatform] = useState('any')
  const [activeStyles, setActiveStyles]         = useState(new Set(['cute','techy','error','soft']))
  const [seed, setSeed]                         = useState('')
  const [leet, setLeet]                         = useState(60)
  const [quantity, setQuantity]                 = useState(12)
  const [names, setNames]                       = useState<string[]>([])
  const [generated, setGenerated]               = useState(false)

  const platform = PLATFORMS.find(p => p.id === selectedPlatform) ?? PLATFORMS[0]

  function toggleStyle(s: string) {
    setActiveStyles(prev => {
      if (prev.has(s) && prev.size === 1) return prev
      const next = new Set(prev)
      next.has(s) ? next.delete(s) : next.add(s)
      return next
    })
  }

  function generate() {
    const result = generateBatch(quantity, {
      styles: Array.from(activeStyles),
      seed: seed.trim() || undefined,
      leetIntensity: leet,
      maxLen: platform.maxLen,
      allowDots: platform.allowDots,
    })
    setNames(result)
    setGenerated(true)
  }

  return (
    <div className="space-y-6">

      {/* platform chips */}
      <div>
        <p className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest mb-3">platform</p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedPlatform(p.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-all',
                selectedPlatform === p.id
                  ? 'border-[var(--lavender)] text-[var(--lavender)] bg-[var(--lavender)]/10'
                  : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--lavender)] hover:text-[var(--lavender)]'
              )}
            >
              <span className="text-sm">{p.icon}</span>
              {p.label}
              {p.id !== 'any' && (
                <span className="font-mono text-[10px] opacity-50">{p.maxLen}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* controls card */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">

        {/* seed + quantity + button */}
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[180px]">
            <label className="block font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest mb-2">
              seed word
            </label>
            <input
              type="text"
              value={seed}
              onChange={e => setSeed(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="k1tt3n, rainb0w…"
              maxLength={24}
              className={cn(
                'w-full bg-[var(--surface2)] border border-[var(--border)] rounded-lg',
                'px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors',
                'placeholder:text-[var(--muted)]/50',
                'focus:border-[var(--lavender)]'
              )}
            />
          </div>

          <div className="min-w-[130px]">
            <label className="block font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest mb-2">
              quantity
            </label>
            <div className="flex gap-1">
              {QUANTITIES.map(q => (
                <button
                  key={q}
                  onClick={() => setQuantity(q)}
                  className={cn(
                    'flex-1 py-2 rounded-lg text-xs font-mono border transition-all',
                    quantity === q
                      ? 'border-[var(--lavender)] text-[var(--lavender)] bg-[var(--lavender)]/10'
                      : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--lavender)]'
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            className={cn(
              'px-6 py-2.5 rounded-xl font-bold text-sm text-[#0a0a0f] transition-all',
              'bg-gradient-to-r from-[var(--pink)] to-[var(--lavender)]',
              'hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-500/30',
              'active:translate-y-0'
            )}
          >
            generate ✦
          </button>
        </div>

        {/* leet slider */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest whitespace-nowrap">
            leet
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={leet}
            onChange={e => setLeet(Number(e.target.value))}
            className="flex-1 h-[3px] appearance-none bg-[var(--border)] rounded-full outline-none
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-[var(--pink)] [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <span className="font-mono text-xs text-[var(--pink)] min-w-[36px] text-right">
            {leet}%
          </span>
        </div>

        {/* style toggles */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-widest">vibes:</span>
          {STYLES.map(s => (
            <button
              key={s}
              onClick={() => toggleStyle(s)}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-medium border transition-all',
                activeStyles.has(s)
                  ? 'border-[var(--cyan)] text-[var(--cyan)] bg-[var(--cyan)]/8'
                  : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--cyan)] hover:text-[var(--cyan)]'
              )}
            >
              {STYLE_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {/* results */}
      {generated && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs text-[var(--muted)]">
              // {names.length} names · {platform.label}
            </span>
            <button
              onClick={generate}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border border-[var(--border)] text-[var(--muted)] hover:border-[var(--lavender)] hover:text-[var(--lavender)] transition-all"
            >
              <Shuffle size={11} />
              regenerate
            </button>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-3 pb-16">
            {names.map((name, i) => (
              <NicknameCard
                key={`${name}-${i}`}
                name={name}
                platformId={selectedPlatform}
                index={i}
              />
            ))}
          </div>
        </div>
      )}

      {!generated && (
        <div className="text-center py-16 text-[var(--muted)]">
          <div className="text-4xl mb-3">✦</div>
          <p className="text-sm">pick your vibes, choose a platform, hit generate.</p>
        </div>
      )}
    </div>
  )
}
