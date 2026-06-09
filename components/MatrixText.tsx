'use client'

import { useEffect, useRef, useState } from 'react'

const MATRIX_CHARS = '0123456789ABCDEFabcdefｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ@#$%&*!?<>[]'

interface Props {
  text: string
  delay?: number
  className?: string
}

export default function MatrixText({ text, delay = 0, className = '' }: Props) {
  const [chars, setChars] = useState<{ char: string; resolved: boolean }[]>(
    text.split('').map(() => ({ char: ' ', resolved: false }))
  )
  const frameRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const FRAME_MS = 38
    const SCRAMBLE = 7
    const STAGGER  = 2
    const origChars = text.split('')
    const startFrame = origChars.map((_, i) => i * STAGGER)
    const lockFrame  = origChars.map((_, i) => i * STAGGER + SCRAMBLE)
    const locked     = new Array(origChars.length).fill(false)

    frameRef.current = 0

    timerRef.current = setTimeout(() => {
      const interval = setInterval(() => {
        const frame = ++frameRef.current
        let allDone = true

        setChars(origChars.map((ch, i) => {
          if (frame < startFrame[i]) { allDone = false; return { char: ch === '@' ? '@' : ' ', resolved: false } }
          if (locked[i]) return { char: ch, resolved: true }
          if (frame >= lockFrame[i]) {
            locked[i] = true
            return { char: ch, resolved: true }
          }
          allDone = false
          return { char: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)], resolved: false }
        }))

        if (allDone) clearInterval(interval)
      }, FRAME_MS)
    }, delay)

    return () => { clearTimeout(timerRef.current) }
  }, [text, delay])

  return (
    <span className={className}>
      {chars.map((c, i) => (
        <span
          key={i}
          className={`nick-char ${c.resolved ? 'resolved' : 'scrambling'}`}
          style={text[i] === '@' ? { color: 'var(--pink)' } : undefined}
        >
          {c.char}
        </span>
      ))}
    </span>
  )
}
