import type { ReactNode } from 'react'

/** Pill badge with a pulsing cyan node. */
export function Pill({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-soft py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium text-brand ${className}`}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative size-2 rounded-full bg-accent" />
      </span>
      {children}
    </span>
  )
}

/** Small uppercase section label with a connected-dots glyph. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] uppercase ${light ? 'text-white/80' : 'text-brand'}`}
    >
      <svg viewBox="0 0 20 8" className="h-2 w-5" aria-hidden>
        <line x1="3" y1="4" x2="17" y2="4" stroke="currentColor" strokeOpacity=".4" strokeWidth="1.5" />
        <circle cx="3" cy="4" r="2.5" fill="currentColor" />
        <circle cx="17" cy="4" r="2.5" fill="#06B6D4" />
      </svg>
      {children}
    </span>
  )
}

/** Category tag used on blog cards & articles. */
export function CategoryTag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md bg-brand-soft px-2 py-1 text-[12px] font-semibold text-brand ${className}`}
    >
      {children}
    </span>
  )
}
