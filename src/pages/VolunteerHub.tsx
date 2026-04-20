import { useState } from 'react'
import { volunteerLeaderboard, volunteerOps } from '../data/mock'
import { PhysicalButton } from '../components/PhysicalButton'
import { SectionDivider } from '../components/SectionDivider'

export function VolunteerHub() {
  const [tab, setTab] = useState<'ops' | 'board'>('ops')
  const [signedUp, setSignedUp] = useState<Record<string, boolean>>({})

  const toggle = (id: string) => {
    setSignedUp((s) => ({ ...s, [id]: !s[id] }))
  }

  return (
    <div className="space-y-3">
      <header>
        <h2 className="font-display text-2xl uppercase text-maroon">Volunteer hub</h2>
        <p className="text-sm text-brown/85 mt-1">Rep the Lions off the field — clock hours, rack up SCORE Points.</p>
      </header>

      <div className="flex border-2 border-brown bg-maroon/10 p-1 gap-1">
        <button
          type="button"
          onClick={() => setTab('ops')}
          className={`flex-1 font-display uppercase text-sm py-2 rounded-sm border-2 ${
            tab === 'ops' ? 'border-gold bg-maroon text-cream' : 'border-transparent text-maroon'
          }`}
        >
          Open shifts
        </button>
        <button
          type="button"
          onClick={() => setTab('board')}
          className={`flex-1 font-display uppercase text-sm py-2 rounded-sm border-2 ${
            tab === 'board' ? 'border-gold bg-maroon text-cream' : 'border-transparent text-maroon'
          }`}
        >
          Depth chart
        </button>
      </div>

      {tab === 'ops' ? (
        <ul className="space-y-3">
          {volunteerOps.map((op) => {
            const applied = !!signedUp[op.id]
            return (
              <li
                key={op.id}
                className="border-l-4 border-gold border-y border-r border-brown bg-cream pl-3 pr-3 py-3"
                style={{ boxShadow: '3px 3px 0 0 #3B1F0A' }}
              >
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="font-display text-lg uppercase text-maroon leading-tight">{op.name}</p>
                    <p className="text-xs text-brown/75 mt-1">{op.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-gold text-xl tabular-nums">+{op.points}</p>
                    <p className="text-[10px] uppercase text-brown/65">pts</p>
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center gap-2">
                  <span className="text-xs font-medium text-brown">
                    {op.spots} spots left
                  </span>
                  <PhysicalButton
                    variant={applied ? 'cream' : 'gold'}
                    className="!py-2 !px-3 text-xs"
                    onClick={() => toggle(op.id)}
                  >
                    {applied ? "You're in" : 'Apply'}
                  </PhysicalButton>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="border-2 border-brown bg-[#2a1810] text-cream">
          <div className="bg-maroon px-2 py-2 border-b-2 border-gold flex justify-between font-display text-xs uppercase tracking-widest">
            <span>Pos</span>
            <span>Volunteer</span>
            <span>SCORE</span>
          </div>
          <ul>
            {volunteerLeaderboard.map((row) => (
              <li
                key={row.rank}
                className="grid grid-cols-[2.5rem_1fr_4rem] gap-2 items-center px-2 py-2 border-b border-cream/10 text-sm"
              >
                <span className="font-display text-gold text-lg">{row.rank}</span>
                <div>
                  <p className="font-semibold leading-tight">{row.name}</p>
                  <p className="text-[10px] uppercase text-cream/50">{row.role}</p>
                </div>
                <span className="font-display text-right tabular-nums text-gold">{row.pts}</span>
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-center text-cream/45 py-2 uppercase tracking-wider">
            Unofficial roster — ties broken by hours served
          </p>
        </div>
      )}

      <SectionDivider />

      <div className="text-center border-2 border-dashed border-brown/35 py-8 px-4">
        <p className="font-display uppercase text-maroon">No games this week?</p>
        <p className="text-sm text-brown/80 mt-2">
          Check back soon, Mountain Lion — we post new shifts every Monday.
        </p>
      </div>
    </div>
  )
}
