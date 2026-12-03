import { ArrowRight, Compass, FileChartColumn, Users, Wallet, type LucideIcon } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import Button from '@/components/ui/Button'
import NodePattern from '@/components/ui/NodePattern'
import { Eyebrow } from '@/components/ui/Badge'

const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Users,
    title: 'Expert Team',
    text: 'Certified media buyers, developers and designers working on your account — no outsourcing.',
  },
  {
    icon: Compass,
    title: 'Custom Strategy',
    text: 'No templates. Every plan is built around your market, margins and growth targets.',
  },
  {
    icon: FileChartColumn,
    title: 'Transparent Reporting',
    text: 'Clear weekly and monthly reports showing spend, leads, sales and what we do next.',
  },
  {
    icon: Wallet,
    title: 'Affordable Growth Packages',
    text: 'Flexible packages for startups and SMEs that scale as your results grow.',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Free Business Audit',
    text: 'We review your ads, website, social presence and tracking to uncover the quickest wins.',
    tags: ['Ad account review', 'Website & CRO check'],
  },
  {
    n: '02',
    title: 'Custom Growth Strategy',
    text: 'You get a clear roadmap with channels, budget split, creative plan and target KPIs.',
    tags: ['Channel plan', 'KPI targets'],
  },
  {
    n: '03',
    title: 'Launch, Scale & Report',
    text: 'We launch, optimise every week and scale what works — with transparent reporting throughout.',
    tags: ['Weekly optimisation', 'Monthly reports'],
  },
]

export default function WhyProcess() {
  return (
    <section id="why" className="py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pr-8">
            <SectionHeader
              eyebrow="Why Tech Dots"
              title="A growth partner that's accountable for results"
              description="We're a Mirpur, Dhaka-based team that treats your budget like our own. Every campaign is planned, tracked and reported with complete transparency."
            />
            <Button href="/#contact" className="mt-9">
              Book Your Free Audit
              <ArrowRight />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-surface p-6 transition hover:bg-white hover:shadow-card">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-white text-brand">
                  <f.icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[18px] font-bold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10 lg:p-14">
          <NodePattern className="pointer-events-none absolute -right-24 -bottom-24 w-[560px] text-brand/[0.06]" />
          <div className="relative flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>How We Work</Eyebrow>
              <h3 className="mt-4 text-[28px] leading-tight font-bold tracking-[-0.03em] sm:text-[32px]">
                From audit to scale in three clear steps
              </h3>
            </div>
            <p className="max-w-[380px] text-[15px] leading-relaxed">
              A simple, proven workflow — so you always know what's happening and why.
            </p>
          </div>

          <ol className="relative mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative">
                <div className="flex items-center">
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-brand bg-white font-display text-[17px] font-bold text-brand shadow-[0_0_0_6px_rgba(37,99,235,0.08)]">
                    {s.n}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span aria-hidden className="relative ml-4 hidden flex-1 border-t-2 border-dashed border-brand/30 lg:block">
                      <ArrowRight className="absolute -top-[11px] -right-1 size-5 text-brand" />
                    </span>
                  )}
                </div>
                <h4 className="mt-6 text-[20px] font-bold">{s.title}</h4>
                <p className="mt-2.5 max-w-[340px] text-[15px] leading-relaxed">{s.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-md border border-line bg-white px-2.5 py-1 text-[12px] font-medium text-navy">
                      {t}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
