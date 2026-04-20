import type { ReactNode } from 'react'

export function TicketStub({
  title,
  detail,
  cost,
  footer,
  onRedeem,
}: {
  title: string
  detail: string
  cost: number
  footer?: ReactNode
  onRedeem?: () => void
}) {
  return (
    <div
      className="tear-edge relative bg-cream border-2 border-brown text-left flex flex-col min-h-[200px]"
      style={{ boxShadow: '4px 4px 0 0 #3B1F0A' }}
    >
      <div className="border-b-2 border-dashed border-brown/40 px-3 py-2 flex justify-between items-start bg-maroon/5">
        <div>
          <p className="font-display text-lg uppercase text-maroon leading-tight">{title}</p>
          <p className="text-xs text-brown/80 mt-1">{detail}</p>
        </div>
        <span className="font-display text-gold text-xl tabular-nums">{cost}</span>
      </div>
      <div className="flex-1 px-3 py-3 flex flex-col justify-between">
        <p className="text-[10px] uppercase tracking-widest text-brown/60">Redeem with SCORE Points</p>
        {footer}
        <button
          type="button"
          onClick={onRedeem}
          className="mt-3 w-full font-display uppercase text-sm py-2 border-2 border-maroon bg-gold text-brown shadow-[inset_0_-2px_0_0_rgba(0,0,0,0.12)] active:translate-y-px rounded-sm"
        >
          Claim ticket
        </button>
      </div>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 h-16 w-px border-l border-dashed border-brown/35" aria-hidden />
    </div>
  )
}
