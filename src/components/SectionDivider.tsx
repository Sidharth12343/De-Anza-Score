export function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-4" role="separator">
      <div className="h-px flex-1 bg-maroon/25 relative">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-gold" />
      </div>
      {label ? (
        <span className="font-display text-xs uppercase tracking-[0.2em] text-maroon/80 whitespace-nowrap">
          {label}
        </span>
      ) : null}
      <div className="h-px flex-1 bg-maroon/25 relative">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-gold" />
      </div>
    </div>
  )
}
