import { useEffect, useState } from 'react'

function useAnimatedInteger(target: number, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    let raf = 0
    let cancelled = false
    const from = 0
    const to = target

    const step = (ts: number) => {
      if (cancelled) return
      if (start === null) start = ts
      const p = Math.min(1, (ts - start) / durationMs)
      const eased = 1 - (1 - p) ** 3
      setValue(Math.round(from + (to - from) * eased))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [target, durationMs])

  return value
}

export function ScoreboardPoints({
  points,
  label = 'SCORE Points',
  className = '',
}: {
  points: number
  label?: string
  className?: string
}) {
  const display = useAnimatedInteger(points)
  const formatted = display.toLocaleString()

  return (
    <div
      className={`relative border-4 border-brown bg-maroon px-4 py-6 text-center ${className}`}
      style={{
        boxShadow:
          'inset 0 0 0 2px #F5A623, inset 0 4px 0 0 rgba(255,255,255,0.06), 4px 4px 0 0 #3B1F0A',
      }}
    >
      <div className="absolute left-2 top-2 h-2 w-2 rounded-full bg-gold/40" aria-hidden />
      <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gold/40" aria-hidden />
      <p className="font-display text-[0.65rem] uppercase tracking-[0.35em] text-gold">{label}</p>
      <p
        className="font-display text-6xl font-bold tabular-nums text-cream leading-none mt-2"
        style={{ textShadow: '3px 3px 0 #3B1F0A' }}
      >
        {formatted}
      </p>
      <div className="mt-4 flex gap-1 justify-center" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${i < 8 ? 'bg-gold' : 'bg-brown/40'}`}
          />
        ))}
      </div>
    </div>
  )
}
