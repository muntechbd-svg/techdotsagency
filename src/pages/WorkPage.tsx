import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SITE } from '@/config/site'
import { DEMO_FEATURED_WORKS } from '@/data/works'
import { fetchPublishedWorks } from '@/lib/api'
import type { FeaturedWorkRecord } from '@/types/database'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { WorkCard } from '@/components/home/Work'
import NewsletterBand from '@/components/blog/NewsletterBand'

export default function WorkPage() {
  const [works, setWorks] = useState<FeaturedWorkRecord[]>(DEMO_FEATURED_WORKS)

  useEffect(() => {
    document.title = 'Featured Work — Tech Dots Agency'
    let active = true
    fetchPublishedWorks().then(({ data }) => {
      if (active) setWorks(data)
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
          <Eyebrow>Featured Work</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-[760px] text-[40px] leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[52px]">
            Results We&apos;ve Engineered for <span className="text-brand">Growing Brands</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[580px] text-[17px] leading-relaxed">
            A snapshot of recent websites and campaigns — each one built around a measurable business goal.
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {works.map((w, i) => (
              <WorkCard key={w.id} work={w} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <NewsletterBand />
    </>
  )
}
