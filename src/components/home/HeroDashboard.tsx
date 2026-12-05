import { Bell, TrendingDown, TrendingUp } from 'lucide-react'

const CONVERSION = [2.1, 2.5, 2.3, 3.0, 3.4, 3.1, 4.0, 4.4, 4.2, 5.3, 6.1, 7.8]
const W = 520
const H = 150
const MAX = 9

function buildPaths() {
  const pts = CONVERSION.map((v, i) => [(i / (CONVERSION.length - 1)) * W, H - (v / MAX) * H] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  return { line, area: `${line} L${W},${H} L0,${H} Z`, last: pts[pts.length - 1] }
}

const CHANNELS = [
  { label: 'Meta Ads', value: 58, color: 'bg-brand' },
  { label: 'Google PPC', value: 27, color: 'bg-accent' },
  { label: 'Organic / SEO', value: 15, color: 'bg-slate-300' },
]

export default function HeroDashboard() {
  const { line, area, last } = buildPaths()

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-brand/15 via-accent/10 to-transparent blur-3xl" />

      <div className="relative rounded-[20px] border border-line bg-white p-5 shadow-float sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-medium text-muted">Campaign Overview</p>
            <p className="font-display text-[17px] font-bold tracking-tight text-navy">Q2 Growth Campaign</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-lg border border-line px-2.5 py-1 text-[12px] font-medium text-body sm:inline">
              Last 90 days
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 py-1 text-[12px] font-semibold text-brand">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent" />
                <span className="relative size-1.5 rounded-full bg-accent" />
              </span>
              Live
            </span>
          </div>
        </div>

        {/* KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          <div className="col-span-2 rounded-xl bg-brand p-3.5 text-white sm:col-span-1 sm:p-4">
            <p className="text-[12px] font-medium text-white/75">ROAS</p>
            <p className="mt-1 font-display text-[24px] leading-none font-bold tracking-tight sm:text-[26px]">+340%</p>
            <p className="mt-2 text-[11px] text-white/75">4.4x return on spend</p>
          </div>
          <div className="min-w-0 rounded-xl border border-line p-3.5 sm:p-4">
            <p className="text-[12px] font-medium text-muted">Leads Generated</p>
            <p className="mt-1 font-display text-[22px] leading-none font-bold tracking-tight text-navy sm:text-[26px]">
              1,284
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
              <TrendingUp className="size-3 shrink-0" /> +62% vs last period
            </p>
          </div>
          <div className="min-w-0 rounded-xl border border-line p-3.5 sm:p-4">
            <p className="text-[12px] font-medium text-muted">Conversion Rate</p>
            <p className="mt-1 font-display text-[22px] leading-none font-bold tracking-tight text-navy sm:text-[26px]">
              7.8%
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
              <TrendingUp className="size-3 shrink-0" /> +2.4 pts
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="mt-3 rounded-xl border border-line p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold text-navy">Conversion Rate</p>
            <div className="flex items-center gap-3 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-brand" /> This campaign
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 rounded-full bg-slate-300" /> Benchmark
              </span>
            </div>
          </div>
          <div className="relative mt-3">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-[150px] w-full overflow-visible">
              <defs>
                <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity=".22" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75].map((f) => (
                <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#E2E8F0" vectorEffect="non-scaling-stroke" />
              ))}
              <line
                x1="0"
                x2={W}
                y1={H - (2.6 / MAX) * H}
                y2={H - (2.6 / MAX) * H}
                stroke="#CBD5E1"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <path d={area} fill="url(#hero-area)" />
              <path d={line} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-brand shadow-[0_0_0_4px_rgba(37,99,235,0.18)]"
              style={{ left: `${(last[0] / W) * 100}%`, top: `${(last[1] / H) * 100}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] font-medium text-muted">
            {['Wk 1', 'Wk 3', 'Wk 5', 'Wk 7', 'Wk 9', 'Wk 12'].map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>

        {/* Channel split */}
        <div className="mt-3 rounded-xl border border-line p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-navy">Leads by Channel</p>
            <p className="text-[11px] text-muted">1,284 total</p>
          </div>
          <div className="mt-3 flex h-2 gap-1 overflow-hidden rounded-full">
            {CHANNELS.map((c) => (
              <span key={c.label} className={`${c.color} rounded-full`} style={{ width: `${c.value}%` }} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-body">
            {CHANNELS.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-1.5">
                <span className={`size-2 rounded-full ${c.color}`} />
                {c.label} <span className="font-semibold text-navy">{c.value}%</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Docked status & CPL cards below dashboard so nothing underneath is overlapped */}
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 rounded-xl border border-line bg-white py-2.5 pr-4 pl-3 shadow-card">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
            <Bell className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-navy">New lead captured</p>
            <p className="text-[11px] text-muted">via Meta Lead Form · just now</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white px-4 py-2.5 shadow-card sm:block">
          <p className="text-[11px] font-medium text-muted">Cost per Lead</p>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-tight text-navy">৳142</span>
            <span className="inline-flex items-center gap-0.5 rounded-md bg-accent/10 px-1.5 py-0.5 text-[11px] font-semibold text-cyan-700">
              <TrendingDown className="size-3" /> 38%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
