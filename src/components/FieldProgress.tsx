/** Yard-line style season progress */
export function FieldProgress({ pct }: { pct: number }) {
  const safe = Math.min(100, Math.max(0, pct))
  const ticks = [0, 10, 20, 30, 40, 50, 40, 30, 20, 10, 0]

  return (
    <div className="mt-2">
      <div className="flex justify-between font-display text-[10px] uppercase text-brown/70 mb-1">
        <span>Kickoff</span>
        <span>Goal line</span>
      </div>
      <div
        className="relative h-14 border-2 border-brown bg-[#1a4d2e] overflow-hidden"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 9.5%, rgba(250,243,224,0.12) 9.5%, rgba(250,243,224,0.12) 10%)`,
        }}
      >
        <div className="absolute inset-y-2 left-1/2 w-0.5 bg-cream/40" aria-hidden />
        <div
          className="absolute bottom-0 top-0 left-0 bg-maroon/85 border-r-4 border-gold"
          style={{ width: `${safe}%` }}
        />
        <div className="absolute inset-x-0 bottom-1 flex justify-between px-1 pointer-events-none">
          {ticks.map((t, i) => (
            <span key={i} className="font-display text-[9px] text-cream/90 tabular-nums">
              {t}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-1 text-xs text-brown/80">Season progress — your yardage to the end zone.</p>
    </div>
  )
}
