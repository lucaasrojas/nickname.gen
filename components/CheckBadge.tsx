'use client'

import { useEffect, useState } from 'react'
import type { CheckResult } from '@/lib/checkers'

interface Props {
  username: string
  platformId: string
  platformLabel: string
  platformIcon: string
  profileUrl: string
}

export default function CheckBadge({ username, platformId, platformLabel, platformIcon, profileUrl }: Props) {
  const [result, setResult] = useState<CheckResult | 'loading'>('loading')

  useEffect(() => {
    let cancelled = false
    setResult('loading')

    fetch(`/api/check?username=${encodeURIComponent(username)}&platform=${platformId}`)
      .then(r => r.json())
      .then(data => { if (!cancelled) setResult(data.result) })
      .catch(() => { if (!cancelled) setResult('unknown') })

    return () => { cancelled = true }
  }, [username, platformId])

  const dot = {
    loading:   { color: 'text-[var(--muted)]',    symbol: '○', title: 'Checking…' },
    available: { color: 'text-[var(--cyan)]',      symbol: '✓', title: 'Available' },
    taken:     { color: 'text-[var(--pink)]',      symbol: '✗', title: 'Taken' },
    unknown:   { color: 'text-[var(--lavender)]',  symbol: '?', title: 'Unknown / blocked' },
  }[result]

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`${dot.title} on ${platformLabel}`}
      className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/5 transition-colors group"
    >
      <span className="text-sm w-4 text-center">{platformIcon}</span>
      <span className="text-xs text-[var(--text)] flex-1">{platformLabel}</span>
      <span className={`font-mono text-xs font-bold ${dot.color} ${result === 'loading' ? 'animate-pulse' : ''}`}>
        {dot.symbol}
      </span>
    </a>
  )
}
