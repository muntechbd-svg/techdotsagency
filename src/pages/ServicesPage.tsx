import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { DEMO_SERVICES } from '@/data/services'
import { fetchServices } from '@/lib/api'
import type { ServiceRecord } from '@/types/database'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Badge'
import { ServiceCard } from '@/components/home/Services'
import NewsletterBand from '@/components/blog/NewsletterBand'
import { SITE } from '@/config/site'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceRecord[]>(DEMO_SERVICES)

  useEffect(() => {
    document.title = 'Services & Pricing — Tech Dots Agency'
    let active = true
    fetchServices().then(({ data }) => {
      if (active) setServices(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_90%_at_50%_0%,black,transparent_80%)]"
        />
        <Container className="relative py-16 text-center lg:py-20">
          <Eyebrow>Services & Pricing</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-[760px] text-[40px] leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[52px]">
            Growth Packages Built for <span className="text-brand">Measurable ROI</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[580px] text-[17px] leading-relaxed">
            Transparent pricing and execution across performance marketing, high-converting websites, creative, and
            analytics.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/#contact" size="lg">
              Get a Free Audit
              <ArrowRight />
            </Button>
            <Button href={SITE.whatsappHref} variant="outline" size="lg">
              <WhatsAppIcon className="text-brand" />
              Chat on WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <NewsletterBand />
    </>
  )
}
