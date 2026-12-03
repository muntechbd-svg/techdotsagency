import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from '@/lib/router'
import { NAV_LINKS, SITE } from '@/config/site'
import Container from '@/components/ui/Container'
import TechDotsLogo from '@/components/TechDotsLogo'
import NodePattern from '@/components/ui/NodePattern'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  ThreadsIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/ui/BrandIcons'

const SERVICE_LINKS = [
  'Performance Marketing',
  'Meta & Facebook Ads',
  'Web Design & Development',
  'Social Media Management',
  'SEO & Analytics',
  'Online Reputation Management',
]

const SOCIALS = [
  { label: 'Facebook', href: SITE.socials.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: 'LinkedIn', href: SITE.socials.linkedin, Icon: LinkedInIcon },
  { label: 'TikTok', href: SITE.socials.tiktok, Icon: TikTokIcon },
  { label: 'Threads', href: SITE.socials.threads, Icon: ThreadsIcon },
  { label: 'X (Twitter)', href: SITE.socials.x, Icon: XIcon },
]

function ColumnTitle({ children }: { children: string }) {
  return <h4 className="text-[13px] font-semibold tracking-[0.14em] text-white uppercase">{children}</h4>
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-400">
      <NodePattern className="pointer-events-none absolute -top-24 -right-40 w-[760px] text-white/[0.06]" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block" aria-label="Tech Dots home">
              <TechDotsLogo variant="dark" layout="badge" className="size-36" />
            </Link>
            <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed">
              Tech Dots is a full-stack digital marketing agency in Mirpur, Dhaka. We combine performance ads,
              high-converting websites and transparent reporting to help businesses grow.
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul className="mt-5 space-y-3 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColumnTitle>Services</ColumnTitle>
            <ul className="mt-5 space-y-3 text-[15px]">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <Link to="/#services" className="transition hover:text-white">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-accent" />
                {SITE.location}
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex gap-3 transition hover:text-white">
                  <Mail className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 transition hover:text-white"
                >
                  <WhatsAppIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  {SITE.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-[14px] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tech Dots Agency. All rights reserved.</p>
          <p className="flex gap-6">
            <span>{SITE.domain}</span>
            <span className="text-slate-500">We Help You To Grow</span>
          </p>
        </div>
      </Container>
    </footer>
  )
}
