export const SITE = {
  name: 'Tech Dots',
  domain: 'techdotsagency.com',
  tagline: 'We Help You To Grow',
  email: 'techdotsagency@gmail.com',
  whatsappNumber: '+8801810304444',
  whatsappDisplay: '+8801810-304444',
  phoneDisplay: '+8809697-794444',
  phoneHref: 'tel:+8809697794444',
  whatsappHref: 'https://wa.me/8801810304444',
  location: 'Mirpur, Dhaka, Bangladesh',
  socials: {
    facebook: 'https://www.facebook.com/Techdots.Agency',
    instagram: 'https://www.instagram.com/techdotsagencybd',
    linkedin: 'https://www.linkedin.com/company/techdotsagency/',
    tiktok: 'https://www.tiktok.com/@techdotsagency',
    threads: 'https://www.threads.com/@techdotsagencybd',
    x: 'https://x.com/TechDotsBD',
  },
  /** Optional Cal.com or Calendly scheduling URL (leave empty to hide external booking button). */
  bookingUrl: '',
} as const

export function whatsappUrlWithText(message?: string) {
  if (!message) return SITE.whatsappHref
  return `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/#work' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/#contact' },
] as const

export const SERVICE_OPTIONS = [
  'Performance Marketing (Meta / PPC)',
  'Web Design & Development',
  'Social Media & Creative',
  'SEO, ORM & Analytics',
  'Not sure yet — I need advice',
] as const
