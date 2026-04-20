import { useState } from 'react'
import { rewards } from '../data/mock'
import { ScoreboardPoints } from '../components/ScoreboardPoints'
import { TicketStub } from '../components/TicketStub'
import { SectionDivider } from '../components/SectionDivider'

const BALANCE = 2840

export function RewardsStore() {
  const [notice, setNotice] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-2xl uppercase text-maroon">Rewards store</h2>
        <p className="text-sm text-brown/85 mt-1">Cash in SCORE Points for real gameday perks.</p>
      </div>

      <ScoreboardPoints points={BALANCE} label="Points balance" className="scale-95 origin-top" />

      {notice ? (
        <p className="text-sm text-center border-2 border-maroon bg-cream-muted px-2 py-2 font-medium">{notice}</p>
      ) : null}

      <SectionDivider label="Ticket window" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rewards.map((r) => (
          <TicketStub
            key={r.id}
            title={r.title}
            detail={r.detail}
            cost={r.cost}
            onRedeem={() =>
              setNotice(
                r.cost > BALANCE
                  ? 'Not enough points yet — keep volunteering and checking in.'
                  : `Reserved: ${r.title}. Pick up at the alumni booth.`,
              )
            }
          />
        ))}
      </div>
    </div>
  )
}
