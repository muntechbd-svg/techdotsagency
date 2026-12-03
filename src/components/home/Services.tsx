import { useEffect, useState } from 'react'
import { ArrowRight, Check, Megaphone, MonitorSmartphone, Palette, SearchCheck, type LucideIcon } from 'lucide-react'
import { Link } from '@/lib/router'
import { DEMO_SERVICES } from '@/data/services'
import { fetchServices } from '@/lib/api'
import type { ServiceRecord } from '@/types/database'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'

const ICON_CYCLE: LucideIcon[] = [Megaphone, MonitorSmartphone, Palette, SearchCheck]

export function getServiceIcon(category: string, index: number): LucideIcon {
  const lower = category.toLowerCase()
  if (lower.includes('performance') || lower.includes('ads') || lower.includes('marketing')) return Megaphone
  if (lower.includes('web') || lower.includes('dev') || lower.includes('landing')) return MonitorSmartphone
  if (lower.includes('social') || lower.includes('creative') || lower.includes('design')) return Palette
  if (lower.includes('seo') || lower.includes('orm') || lower.includes('analytics')) return SearchCheck
  return ICON_CYCLE[index % ICON_CYCLE.length]
}

export function ServiceCard({ service, index }: { service: ServiceRecord; index: number }) {
  const Icon = getServiceIcon(service.category || service.title, index)
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon className="size-[22px]" strokeWidth={1.8} />
        </span>
        {service.price_text ? (
          <span className="rounded-md bg-brand-soft px-2.5 py-1 text-[12px] font-semibold text-brand">
            {service.price_text}
          </span>
        ) : (
          <span className="font-display text-[13px] font-semibold text-slate-300">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-[20px] leading-snug font-bold">{service.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed">{service.description}</p>
      <ul className="mt-6 space-y-3 border-t border-line pt-6">
        {service.features.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14px] font-medium text-navy">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2.5} />
            {item}
          </li>
        ))}
      </ul>
      <Link
        to="/#contact"
        className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[14px] font-semibold text-brand"
      >
        Discuss this service
        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </Link>
    </article>
  )
}

export default function Services() {
  const [services, setServices] = useState<ServiceRecord[]>(DEMO_SERVICES)

  useEffect(() => {
    let active = true
    fetchServices().then(({ data }) => {
      if (active) setServices(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="services" className="border-y border-line bg-surface py-24 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="What We Do"
            title="Services Built for Measurable ROI"
            description="Four connected pillars that work as one growth system — so every taka you invest can be tracked back to results."
          />
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-brand"
          >
            View all services & pricing
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </Container>
    </section>
  )
}
