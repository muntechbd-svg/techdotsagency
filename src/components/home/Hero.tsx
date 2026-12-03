import { ArrowRight, Star } from 'lucide-react'
import { SITE } from '@/config/site'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import NodePattern from '@/components/ui/NodePattern'
import { Pill } from '@/components/ui/Badge'
import { FacebookIcon, WhatsAppIcon } from '@/components/ui/BrandIcons'
import HeroDashboard from './HeroDashboard'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_20%_30%,black,transparent_75%)]"
      />
      <NodePattern className="pointer-events-none absolute top-0 -right-32 hidden w-[820px] text-brand/[0.07] lg:block" />

      <Container className="relative grid grid-cols-1 items-center gap-16 pt-14 pb-20 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-6">
          <Pill>Full-Stack Digital Marketing Agency</Pill>

          <h1 className="mt-7 text-[40px] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">
            Complete Digital Marketing Solutions <span className="font-semibold text-slate-300">—</span>{' '}
            <span className="text-brand">We Help You To Grow</span>
          </h1>

          <p className="mt-7 max-w-[520px] text-lg leading-relaxed text-body">
            Data-driven ad campaigns, high-converting websites, and measurable growth strategies tailored for modern
            businesses.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/#contact" size="lg">
              Get a Free Consultation
              <ArrowRight />
            </Button>
            <Button href={SITE.whatsappHref} variant="outline" size="lg">
              <WhatsAppIcon className="text-brand" />
              Chat on WhatsApp
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-line pt-7">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
              <FacebookIcon className="size-5" />
            </span>
            <div className="text-[14px] leading-snug">
              <div className="flex items-center gap-0.5 text-brand">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-body">
                <span className="font-semibold text-navy">100% Recommended on Facebook</span> (13+ Verified Reviews)
                <span className="mx-2 text-slate-300">•</span>
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <HeroDashboard />
        </div>
      </Container>
    </section>
  )
}
