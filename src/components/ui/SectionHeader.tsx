import type { ReactNode } from 'react'
import { Eyebrow } from './Badge'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({ eyebrow, title, description, align = 'left', className = '' }: Props) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-[680px] text-center' : 'max-w-[620px]'} ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-[32px] leading-[1.15] font-bold tracking-[-0.03em] sm:text-[40px]">{title}</h2>
      {description && <p className="mt-4 text-[17px] leading-relaxed text-body">{description}</p>}
    </div>
  )
}
