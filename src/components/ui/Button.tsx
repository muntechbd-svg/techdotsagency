import type { ReactNode } from 'react'
import { Link } from '@/lib/router'

type Variant = 'primary' | 'outline' | 'white' | 'ghost-light'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white shadow-brand hover:bg-brand-hover',
  outline: 'border border-line bg-white text-navy hover:border-brand/50 hover:text-brand',
  white: 'bg-white text-brand hover:bg-brand-soft',
  'ghost-light': 'border border-white/25 text-white hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm gap-2',
  md: 'h-12 px-5 text-[15px] gap-2',
  lg: 'h-14 px-7 text-base gap-2.5',
}

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: Variant
  size?: Size
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
}: ButtonProps) {
  const cls = `inline-flex shrink-0 items-center justify-center rounded-xl font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:size-[1.15em] ${variants[variant]} ${sizes[size]} ${className}`

  if (href?.startsWith('/')) {
    return (
      <Link to={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  )
}
