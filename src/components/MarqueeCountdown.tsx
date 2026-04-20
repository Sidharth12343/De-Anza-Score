import { useEffect, useState } from 'react'

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

export function MarqueeCountdown({ targetDate }: { targetDate: Date }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = Math.max(0, targetDate.getTime() - now)
  const days = Math.floor(diff / (24 * 60 * 60 * 1000))
  const hrs = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
  const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000))
  const secs = Math.floor((diff % (60 * 1000)) / 1000)

  const ticker = `NEXT HOME GAME · ${days}D ${pad(hrs)}:${pad(mins)}:${pad(secs)} · `

  return (
    <div
      className="border-y-4 border-brown bg-maroon-dark overflow-hidden"
      style={{ boxShadow: 'inset 0 2px 0 0 #F5A623' }}
    >
      <div className="relative h-11 flex items-center">
        <div className="marquee-inner flex whitespace-nowrap font-display text-sm uppercase tracking-widest text-gold">
          <span className="px-8">{ticker.repeat(4)}</span>
          <span className="px-8" aria-hidden>
            {ticker.repeat(4)}
          </span>
        </div>
      </div>
    </div>
  )
}
