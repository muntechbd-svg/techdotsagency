import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/lib/router'
import { DEMO_FEATURED_WORKS } from '@/data/works'
import { fetchPublishedWorks } from '@/lib/api'
import type { FeaturedWorkRecord } from '@/types/database'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import { AdsCaseMock, EcommerceMock, LandingMock } from './WorkMockups'

function getFallbackMockup(work: FeaturedWorkRecord, index: number): ReactNode {
  const hint = `${work.category} ${work.title}`.toLowerCase()
  if (hint.includes('e-commerce') || hint.includes('ecommerce') || hint.includes('store')) {
    return <EcommerceMock />
  }
  if (hint.includes('landing') || hint.includes('real estate')) {
    return <LandingMock />
  }
  if (hint.includes('ads') || hint.includes('meta') || hint.includes('facebook')) {
    return <AdsCaseMock />
  }
  const cycle = [<EcommerceMock key="ec" />, <LandingMock key="lp" />, <AdsCaseMock key="ads" />]
  return cycle[index % cycle.length]
}

function normalizeProjectUrl(url: string | null | undefined): string | null {
  const trimmed = url?.trim()
  if (!trimmed) return null
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (trimmed.startsWith('/')) return trimmed
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) return `https://${trimmed}`
  return null
}

export function WorkCard({ work, index }: { work: FeaturedWorkRecord; index: number }) {
  const metrics = [work.metric_primary, work.metric_secondary].map((m) => m.trim()).filter(Boolean)
  const externalHref = normalizeProjectUrl(work.project_url)
  const actionCls =
    'grid size-9 shrink-0 place-items-center rounded-full border border-line text-navy transition group-hover:border-brand group-hover:bg-brand group-hover:text-white'

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative overflow-hidden border-b border-line bg-surface px-7 pt-8 pb-7">
        <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
        <div className="relative transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
          {work.image_url ? (
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-white shadow-card">
              <img src={work.image_url} alt={work.title} loading="lazy" className="size-full object-cover" />
            </div>
          ) : (
            getFallbackMockup(work, index)
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <p className="text-[13px] font-semibold text-brand">{work.category}</p>
        <h3 className="mt-2 text-[20px] leading-snug font-bold">{work.title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed">{work.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <div className="flex flex-wrap gap-2">
            {metrics.map((m, i) => (
              <span
                key={`${work.id}-${i}-${m}`}
                className={`rounded-md px-2.5 py-1 text-[12px] font-semibold ${i === 0 ? 'bg-brand text-white' : 'bg-accent/10 text-cyan-700'}`}
              >
                {m}
              </span>
            ))}
          </div>
          {externalHref ? (
            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View project: ${work.title}`}
              className={actionCls}
            >
              <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <Link to="/#contact" aria-label={`Start a project like ${work.title}`} className={actionCls}>
              <ArrowUpRight className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  const [works, setWorks] = useState<FeaturedWorkRecord[]>(DEMO_FEATURED_WORKS)

  useEffect(() => {
    let active = true
    fetchPublishedWorks().then(({ data }) => {
      if (active) setWorks(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="work" className="border-t border-line py-24 lg:py-28">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Featured Work"
          title="Results we've engineered for growing brands"
          description="A snapshot of recent websites and campaigns — each one built around a measurable business goal."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {works.map((w, i) => (
            <WorkCard key={w.id} work={w} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
