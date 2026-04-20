import { profileStats } from '../data/mock'
import { SectionDivider } from '../components/SectionDivider'
import { IconFootball } from '../components/icons'

const tierColors: Record<string, string> = {
  'Bronze Fan': 'from-amber-900 to-amber-700',
  'Silver Fan': 'from-zinc-500 to-zinc-400',
  'Gold Fan': 'from-yellow-600 to-gold',
  'Platinum Fan': 'from-slate-600 to-slate-400',
}

export function Profile() {
  const s = profileStats
  const tierClass = tierColors[s.tier] ?? 'from-maroon to-maroon-dark'

  return (
    <div className="space-y-4">
      <div
        className={`relative overflow-hidden border-4 border-brown bg-gradient-to-br ${tierClass} text-cream p-4`}
        style={{ boxShadow: '8px 8px 0 #3B1F0A' }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[repeating-linear-gradient(45deg,transparent,transparent 8px,rgba(0,0,0,0.08)_8px,rgba(0,0,0,0.08)_16px)]" />
        <div className="relative flex gap-4">
          <div className="h-24 w-20 border-2 border-cream/50 bg-maroon/40 flex flex-col items-center justify-center shrink-0">
            <IconFootball className="h-10 w-10 text-cream" />
            <span className="font-display text-[10px] uppercase mt-1">Fan</span>
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-cream/80">Card</p>
            <p className="font-display text-2xl uppercase leading-none mt-1">Jamie L.</p>
            <p className="mt-2 inline-block px-2 py-0.5 border border-gold text-gold font-display text-xs uppercase">
              {s.tier}
            </p>
          </div>
        </div>
        <p className="relative mt-4 text-xs text-cream/85 border-t border-cream/25 pt-3">
          Member since 2024 · Section 12 · Loud & proud
        </p>
      </div>

      <SectionDivider label="Season stats" />

      <div className="grid grid-cols-2 gap-3">
        <StatBox label="Games attended" value={s.gamesAttended} />
        <StatBox label="Volunteer hours" value={s.volunteerHours} />
        <StatBox label="Points earned" value={s.pointsEarned} />
        <StatBox label="Challenges done" value={s.challengesCompleted} />
      </div>

      <div className="border-2 border-brown bg-cream px-3 py-3 text-sm text-brown/90">
        <p className="font-display uppercase text-maroon text-xs tracking-widest">Next tier</p>
        <p className="mt-2">
          You are <span className="font-semibold">{s.pointsEarned}</span> SCORE Points toward{' '}
          <span className="font-semibold">Platinum Fan</span>. Keep stacking volunteer shifts.
        </p>
      </div>
    </div>
  )
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div
      className="border-2 border-brown bg-cream-muted/50 px-3 py-3 text-center"
      style={{ boxShadow: '3px 3px 0 #3B1F0A' }}
    >
      <p className="font-display text-3xl text-maroon tabular-nums">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-brown/70 mt-1">{label}</p>
    </div>
  )
}
