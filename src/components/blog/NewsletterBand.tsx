import { ArrowRight } from 'lucide-react'
import { SITE } from '@/config/site'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import NodePattern from '@/components/ui/NodePattern'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'

export default function NewsletterBand() {
  return (
    <section className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-12 sm:px-12 lg:px-16">
          <NodePattern className="pointer-events-none absolute -top-16 -right-24 w-[620px] text-white/[0.07]" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[560px]">
              <h2 className="text-[28px] leading-tight font-bold tracking-[-0.03em] text-white sm:text-[32px]">
                Ready to turn insights into real leads and sales?
              </h2>
              <p className="mt-3 text-[16px] text-slate-300">
                Book a free consultation with our team in Mirpur, Dhaka — we will audit your ads, website, and
                tracking.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/#contact" size="lg">
                Book Free Consultation
                <ArrowRight />
              </Button>
              <Button href={SITE.whatsappHref} variant="ghost-light" size="lg">
                <WhatsAppIcon />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
