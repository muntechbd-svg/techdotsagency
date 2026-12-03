import { Link } from '@/lib/router'
import TechDotsLogo, { TechDotsMark } from '@/components/TechDotsLogo'

export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return <TechDotsMark variant="light" className={className} withRing />
}

export default function Logo({
  light = false,
  layout,
}: {
  light?: boolean
  layout?: 'horizontal' | 'badge'
}) {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="Tech Dots home">
      <TechDotsLogo
        variant={light ? 'dark' : 'light'}
        layout={layout ?? (light ? 'badge' : 'horizontal')}
      />
    </Link>
  )
}
