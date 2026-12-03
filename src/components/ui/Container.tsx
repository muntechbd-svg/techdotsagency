import type { ReactNode } from 'react'

/** 1440px frame → 1200px content column on a 12-col grid. */
export default function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
}
