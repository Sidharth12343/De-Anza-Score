import { recognitionFeed } from '../data/mock'
import { SectionDivider } from '../components/SectionDivider'

export function RecognitionFeed() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="font-display text-2xl uppercase text-maroon">Recognition wall</h2>
        <p className="text-sm text-brown/85 mt-1">Locker room shoutouts for fans who carried the workload.</p>
      </header>

      <SectionDivider label="This week" />

      <ul className="space-y-6">
        {recognitionFeed.map((item) => (
          <li
            key={item.id}
            className="relative bg-[#f0e6d2] border-2 border-brown p-4 rotate-[0.2deg]"
            style={{
              boxShadow: '6px 6px 0 #3B1F0A',
              backgroundImage: `linear-gradient(180deg, rgba(107,26,26,0.06), transparent 40%)`,
            }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-4 bg-gold/90 border border-brown" aria-hidden />
            <p className="font-display text-xs uppercase tracking-[0.25em] text-maroon">{item.badge}</p>
            <div className="mt-3 flex gap-3">
              <div
                className="h-16 w-16 shrink-0 border-2 border-brown bg-maroon/20 flex items-center justify-center font-display text-2xl text-maroon uppercase"
                aria-hidden
              >
                {item.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </div>
              <div>
                <p className="font-display text-lg uppercase text-brown">{item.name}</p>
                <p className="text-sm text-brown/90 mt-1 leading-snug">{item.achievement}</p>
                <p className="mt-2 font-display text-gold text-xl tabular-nums">+{item.points} pts</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <SectionDivider />

      <p className="text-xs text-center text-brown/65">
        Nominate someone on the concourse — names post here after staff review.
      </p>
    </div>
  )
}
