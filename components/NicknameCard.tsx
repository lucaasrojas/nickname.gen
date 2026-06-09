'use client'

import { useRef, useState } from 'react'
import { Copy, Check, ChevronDown } from 'lucide-react'
import MatrixText from './MatrixText'
import CheckBadge from './CheckBadge'
import { PLATFORMS } from '@/lib/platforms'
import { cn } from '@/lib/cn'

interface Props {
  name: string
  platformId: string
  index: number
}

export default function NicknameCard({ name, platformId, index }: Props) {
  const [copied, setCopied]     = useState(false)
  const [open, setOpen]         = useState(false)
  const dropdownRef             = useRef<HTMLDivElement>(null)

  const checkablePlatforms = PLATFORMS.filter(p => p.checkable)

  async function handleCopy() {
    await navigator.clipboard.writeText('@' + name)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  function toggleDropdown(e: React.MouseEvent) {
    e.stopPropagation()
    setOpen(o => !o)
  }

  // close on outside click
  function handleBlur(e: React.FocusEvent) {
    if (!dropdownRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
  }

  return (
    <div
      className={cn(
        'relative rounded-xl border p-4 transition-all duration-150',
        'bg-[var(--surface)] border-[var(--border)]',
        'hover:border-[var(--pink)] hover:shadow-lg hover:shadow-pink-500/5',
        'hover:-translate-y-0.5'
      )}
    >
      {/* nickname */}
      <div className="font-mono text-[15px] font-semibold mb-3 break-all">
        <MatrixText text={'@' + name} delay={index * 60} />
      </div>

      {/* actions row */}
      <div className="flex items-center gap-2">
        {/* copy */}
        <button
          onClick={handleCopy}
          className={cn(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all',
            copied
              ? 'border-[var(--cyan)] text-[var(--cyan)] bg-[var(--cyan)]/5'
              : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--cyan)] hover:text-[var(--cyan)]'
          )}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? 'copied!' : 'copy'}
        </button>

        {/* check availability */}
        <div ref={dropdownRef} className="relative ml-auto" onBlur={handleBlur}>
          <button
            onClick={toggleDropdown}
            className={cn(
              'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all',
              open
                ? 'border-[var(--pink)] text-[var(--pink)] bg-[var(--pink)]/5'
                : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--pink)] hover:text-[var(--pink)]'
            )}
          >
            check
            <ChevronDown size={11} className={cn('transition-transform', open && 'rotate-180')} />
          </button>

          {open && (
            <div className={cn(
              'absolute bottom-full right-0 mb-2 z-50',
              'w-52 rounded-xl border border-[var(--border)] bg-[var(--surface2)]',
              'shadow-xl shadow-black/50 p-1.5'
            )}>
              <p className="font-mono text-[10px] text-[var(--muted)] uppercase tracking-widest px-2 py-1">
                availability
              </p>
              {checkablePlatforms.map(p => (
                <CheckBadge
                  key={p.id}
                  username={name}
                  platformId={p.id}
                  platformLabel={p.label}
                  platformIcon={p.icon}
                  profileUrl={p.profileUrl(name)}
                />
              ))}
              <div className="mt-1 px-2 pt-1 border-t border-[var(--border)]">
                <p className="text-[10px] text-[var(--muted)] leading-relaxed">
                  ✓ available · ✗ taken · ? blocked
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
