import { useId } from 'react'

export type TechDotsLogoProps = {
  variant?: 'light' | 'dark'
  layout?: 'horizontal' | 'badge'
  className?: string
}

type Point = readonly [number, number]

// Exact 6-node geometric network coordinates normalized to a 0..100 icon box
const NODES: readonly Point[] = [
  [36, 27], // 0: Top-Left
  [64, 22], // 1: Top-Right
  [49, 49], // 2: Middle-Center
  [79, 44], // 3: Far-Right
  [26, 63], // 4: Bottom-Left
  [63, 71], // 5: Bottom-Right
]

const EDGES: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 4],
  [0, 3],
  [1, 2],
  [1, 5],
  [4, 2],
  [4, 5],
  [2, 3],
  [3, 5],
]

const NODE_RADIUS = 7.4

function trimEdge(a: Point, b: Point, radius: number) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  return {
    x1: a[0] + ux * radius,
    y1: a[1] + uy * radius,
    x2: b[0] - ux * radius,
    y2: b[1] - uy * radius,
  }
}

export function TechDotsMark({
  variant = 'light',
  className = 'size-10',
  withRing = true,
}: {
  variant?: 'light' | 'dark'
  className?: string
  withRing?: boolean
}) {
  const uid = useId().replace(/:/g, '')
  const gradId = `td-mark-grad-${uid}`

  const gradFrom = variant === 'dark' ? '#93C5FD' : '#2563EB'
  const gradTo = variant === 'dark' ? '#38BDF8' : '#0284C7'

  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="15" y1="85" x2="85" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gradFrom} />
          <stop offset="100%" stopColor={gradTo} />
        </linearGradient>
      </defs>

      {withRing && (
        <circle cx="50" cy="50" r="47" stroke={`url(#${gradId})`} strokeWidth="2.4" />
      )}

      <g transform="translate(-2.5, 3.5)">
        <g stroke={`url(#${gradId})`} strokeWidth="3.2" strokeLinecap="round">
          {EDGES.map(([aIdx, bIdx]) => {
            const seg = trimEdge(NODES[aIdx], NODES[bIdx], NODE_RADIUS)
            return (
              <line
                key={`${aIdx}-${bIdx}`}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
              />
            )
          })}
        </g>

        {NODES.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={NODE_RADIUS}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
          />
        ))}
      </g>
    </svg>
  )
}

export default function TechDotsLogo({
  variant = 'light',
  layout = 'horizontal',
  className = '',
}: TechDotsLogoProps) {
  const uid = useId().replace(/:/g, '')
  const gradId = `td-badge-grad-${uid}`

  const gradFrom = variant === 'dark' ? '#93C5FD' : '#2563EB'
  const gradTo = variant === 'dark' ? '#38BDF8' : '#0284C7'
  const titleColor = variant === 'dark' ? '#FFFFFF' : '#0F172A'
  const taglineColor = variant === 'dark' ? '#FFFFFF' : '#475569'

  if (layout === 'badge') {
    return (
      <svg
        viewBox="0 0 240 240"
        fill="none"
        role="img"
        aria-label="Tech Dots — We Help You To Grow"
        className={className || 'size-36'}
      >
        <defs>
          <linearGradient id={gradId} x1="25" y1="215" x2="215" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={gradFrom} />
            <stop offset="100%" stopColor={gradTo} />
          </linearGradient>
        </defs>

        <circle cx="120" cy="120" r="115" stroke={`url(#${gradId})`} strokeWidth="2.6" />

        <g transform="translate(55, 22) scale(1.24)">
          <g stroke={`url(#${gradId})`} strokeWidth="3.1" strokeLinecap="round">
            {EDGES.map(([aIdx, bIdx]) => {
              const seg = trimEdge(NODES[aIdx], NODES[bIdx], NODE_RADIUS)
              return (
                <line
                  key={`${aIdx}-${bIdx}`}
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                />
              )
            })}
          </g>

          {NODES.map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={NODE_RADIUS}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="3.4"
            />
          ))}
        </g>

        <text
          x="120"
          y="156"
          textAnchor="middle"
          fill={titleColor}
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: '27px',
            fontWeight: 800,
            letterSpacing: '0.07em',
          }}
        >
          TECH DOTS
        </text>

        <text
          x="120"
          y="179"
          textAnchor="middle"
          fill={taglineColor}
          style={{
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: '8.75px',
            fontWeight: 600,
            letterSpacing: '0.26em',
          }}
        >
          WE HELP YOU TO GROW
        </text>
      </svg>
    )
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <TechDotsMark variant={variant} className="size-10 shrink-0" withRing />
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[19px] font-extrabold tracking-[0.06em] uppercase"
          style={{ color: titleColor }}
        >
          TECH DOTS
        </span>
        <span
          className="mt-1 font-sans text-[8.5px] font-semibold tracking-[0.24em] uppercase"
          style={{ color: taglineColor }}
        >
          WE HELP YOU TO GROW
        </span>
      </span>
    </span>
  )
}
