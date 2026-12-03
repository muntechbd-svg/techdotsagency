import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/lib/router'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import { AdsCaseMock, EcommerceMock, LandingMock } from './WorkMockups'

type Project = { category: string; title: string; text: string; metrics: string[]; preview: ReactNode }

const PROJECTS: Project[] = [
  {
    category: 'E-Commerce Storefront',
    title: 'D2C fashion store rebuilt for mobile sales',
    text: 'A fast Shopify-style storefront with simplified checkout and cash-on-delivery clarity.',
    metrics: ['+180% Online Sales', '1.9s Load Time'],
    preview: <EcommerceMock />,
  },
  {
    category: 'High-Converting Landing Page',
    title: 'Real estate lead page that fills the pipeline',
    text: 'A focused, proof-first landing page connected to Meta Lead Ads and WhatsApp follow-up.',
    metrics: ['12.4% Conv. Rate', '-41% Cost per Lead'],
    preview: <LandingMock />,
  },
  {
    category: 'Meta Ads Lead-Gen Case Study',
    title: 'Scaling a service brand on Facebook & Instagram',
    text: 'Structured creative testing and Conversions API tracking to scale spend profitably.',
    metrics: ['+215% Leads', '4.2x ROAS'],
    preview: <AdsCaseMock />,
  },
]

export default function Work() {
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
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="relative overflow-hidden border-b border-line bg-surface px-7 pt-8 pb-7">
                <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
                <div className="relative transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]">
                  {p.preview}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[13px] font-semibold text-brand">{p.category}</p>
                <h3 className="mt-2 text-[20px] leading-snug font-bold">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed">{p.text}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {p.metrics.map((m, i) => (
                      <span
                        key={m}
                        className={`rounded-md px-2.5 py-1 text-[12px] font-semibold ${i === 0 ? 'bg-brand text-white' : 'bg-accent/10 text-cyan-700'}`}
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/#contact"
                    aria-label={`Start a project like ${p.title}`}
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-navy transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
