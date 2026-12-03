import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useRouter } from '@/lib/router'
import { NAV_LINKS, SITE } from '@/config/site'
import Container from '@/components/ui/Container'
import TechDotsLogo from '@/components/TechDotsLogo'
import Button from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/BrandIcons'

function isActive(path: string, to: string) {
  if (to === '/blog') return path.startsWith('/blog')
  if (to === '/services') return path === '/services'
  if (to === '/') return path === '/'
  return false
}

export default function Navbar() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/85 backdrop-blur-lg transition-colors ${scrolled || open ? 'border-line' : 'border-transparent'}`}
    >
      <Container className="flex h-[76px] items-center justify-between gap-6">
        <Link to="/" className="inline-flex items-center" aria-label="Tech Dots home">
          <TechDotsLogo variant="light" layout="horizontal" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => {
            const active = isActive(path, l.to)
            return (
              <Link
                key={l.label}
                to={l.to}
                className={`relative rounded-lg px-4 py-2 text-[15px] font-medium transition-colors ${active ? 'text-brand' : 'text-body hover:text-navy'}`}
              >
                {l.label}
                {active && <span className="absolute inset-x-4 -bottom-[17px] h-0.5 rounded-full bg-brand" />}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={SITE.whatsappHref} variant="outline" size="sm">
            <WhatsAppIcon className="text-brand" />
            WhatsApp Us
          </Button>
          <Button href="/#contact" size="sm">
            Book Free Audit
          </Button>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-line text-navy lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium ${isActive(path, l.to) ? 'bg-brand-soft text-brand' : 'text-navy'}`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Button href={SITE.whatsappHref} variant="outline">
                <WhatsAppIcon className="text-brand" /> WhatsApp
              </Button>
              <Button href="/#contact" onClick={() => setOpen(false)}>
                Book Free Audit
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
