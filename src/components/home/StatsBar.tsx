import Container from '@/components/ui/Container'
import NodePattern from '@/components/ui/NodePattern'

const STATS = [
  { value: '120+', label: 'Campaigns launched' },
  { value: '4.2x', label: 'Average client ROAS' },
  { value: '13+', label: 'Verified 5-star reviews' },
  { value: '<1 hr', label: 'Average response time' },
]

export default function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <NodePattern className="pointer-events-none absolute -top-40 left-1/2 w-[900px] -translate-x-1/2 text-white/[0.05]" />
      <Container className="relative grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`px-2 py-10 sm:px-8 lg:py-12 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 === 1 ? 'border-l lg:border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-white/10`}
          >
            <p className="font-display text-[36px] leading-none font-bold tracking-[-0.03em] text-white lg:text-[44px]">
              {s.value}
            </p>
            <p className="mt-3 flex items-center gap-2 text-[14px] text-slate-400">
              <span className="size-1.5 rounded-full bg-accent" />
              {s.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  )
}
