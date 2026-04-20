import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'maroon' | 'cream'

const styles: Record<Variant, string> = {
  gold:
    'bg-gold text-brown border-2 border-gold-dark shadow-[inset_0_-3px_0_0_rgba(0,0,0,0.15)] active:translate-y-px active:shadow-none',
  maroon:
    'bg-maroon text-cream border-2 border-maroon-dark shadow-[inset_0_-3px_0_0_rgba(0,0,0,0.2)] active:translate-y-px active:shadow-none',
  cream:
    'bg-cream text-brown border-2 border-cream-muted shadow-[inset_0_-2px_0_0_rgba(0,0,0,0.08)] active:translate-y-px',
}

export function PhysicalButton({
  variant = 'gold',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={`font-display uppercase tracking-wide text-sm font-semibold px-4 py-3 rounded-sm transition-transform select-none ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
