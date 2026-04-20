import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { NEXT_GAME } from '../data/mock'
import { ScoreboardPoints } from '../components/ScoreboardPoints'
import { MarqueeCountdown } from '../components/MarqueeCountdown'
import { FieldProgress } from '../components/FieldProgress'
import { PhysicalButton } from '../components/PhysicalButton'
import { SectionDivider } from '../components/SectionDivider'
import { IconCheckIn, IconGift, IconVolunteer } from '../components/icons'

const FAN_POINTS = 2840
const SEASON_PCT = 62

export function Home() {
  const go = useNavigate()
  const [checkInMsg, setCheckInMsg] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      <ScoreboardPoints points={FAN_POINTS} />

      <div className="mt-4 border-2 border-brown bg-cream-muted/40 px-3 py-2">
        <p className="font-display text-xs uppercase text-maroon">Next game</p>
        <p className="text-sm text-brown mt-1">
          vs <span className="font-semibold">{NEXT_GAME.opponent}</span> · {NEXT_GAME.venue}
        </p>
      </div>

      <MarqueeCountdown targetDate={NEXT_GAME.date} />

      {checkInMsg ? (
        <p className="border-2 border-maroon bg-cream-muted px-3 py-2 text-sm text-center font-medium">{checkInMsg}</p>
      ) : null}

      <SectionDivider label="Step up" />

      <div className="grid grid-cols-1 gap-3">
        <PhysicalButton
          variant="gold"
          className="w-full flex items-center justify-center gap-2"
          onClick={() => go('/volunteer')}
        >
          <IconVolunteer className="h-6 w-6" />
          Volunteer sign-up
        </PhysicalButton>
        <div className="grid grid-cols-2 gap-3">
          <PhysicalButton
            variant="maroon"
            className="w-full flex items-center justify-center gap-2"
            onClick={() => go('/rewards')}
          >
            <IconGift className="h-6 w-6" />
            View rewards
          </PhysicalButton>
          <PhysicalButton
            variant="cream"
            className="w-full flex items-center justify-center gap-2"
            onClick={() => setCheckInMsg("You're checked in — +15 SCORE Points when doors open.")}
          >
            <IconCheckIn className="h-6 w-6" />
            Check in
          </PhysicalButton>
        </div>
      </div>

      <SectionDivider label="Season" />

      <div className="border-2 border-brown bg-cream px-3 py-3">
        <div className="flex justify-between items-baseline">
          <span className="font-display uppercase text-sm text-maroon">Season progress</span>
          <span className="font-display text-gold text-lg tabular-nums">{SEASON_PCT}%</span>
        </div>
        <FieldProgress pct={SEASON_PCT} />
      </div>

      <p className="text-center text-xs text-brown/65 pt-2">Earn your stripes — every rep counts for the Mountain Lions.</p>
    </div>
  )
}
