import { useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, Calendar, ChevronDown, CircleCheck, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import { SERVICE_OPTIONS, SITE } from '@/config/site'
import { createBooking } from '@/lib/api'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import NodePattern from '@/components/ui/NodePattern'
import { Eyebrow } from '@/components/ui/Badge'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  ThreadsIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/ui/BrandIcons'

const SOCIALS = [
  { label: 'Facebook', href: SITE.socials.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: 'LinkedIn', href: SITE.socials.linkedin, Icon: LinkedInIcon },
  { label: 'TikTok', href: SITE.socials.tiktok, Icon: TikTokIcon },
  { label: 'Threads', href: SITE.socials.threads, Icon: ThreadsIcon },
  { label: 'X (Twitter)', href: SITE.socials.x, Icon: XIcon },
]

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon | (({ className }: { className?: string }) => ReactNode)
  label: string
  children: ReactNode
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-[12px] font-medium tracking-wide text-white/60 uppercase">{label}</p>
        <div className="mt-0.5 text-[16px] font-medium text-white">{children}</div>
      </div>
    </li>
  )
}

const inputCls =
  'h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-navy placeholder:text-muted transition outline-none focus:border-brand focus:ring-4 focus:ring-brand/10'

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[14px] font-medium text-navy">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    const form = e.currentTarget
    const fd = new FormData(form)
    const name = String(fd.get('name') ?? '')
    const whatsapp = String(fd.get('whatsapp') ?? '')
    const business_url = String(fd.get('url') ?? '')
    const service = String(fd.get('service') ?? '')

    setError('')
    setSubmitting(true)
    try {
      await createBooking({ name, whatsapp, business_url, service })
      form.reset()
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:grid-cols-12">
          {/* Contact details */}
          <div className="relative overflow-hidden bg-brand p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <NodePattern className="pointer-events-none absolute -right-40 -bottom-20 w-[620px] text-white/10" />
            <div className="relative">
              <Eyebrow light>Free Consultation</Eyebrow>
              <h2 className="mt-4 text-[32px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[36px]">
                Let's map out your next stage of growth
              </h2>
              <p className="mt-4 max-w-[400px] text-[16px] leading-relaxed text-white/80">
                Tell us about your business and we'll send back a free audit with clear, actionable next steps —
                usually within 24 hours.
              </p>

              <ul className="mt-10 space-y-6">
                <ContactRow icon={MapPin} label="Office">
                  {SITE.location}
                </ContactRow>
                <ContactRow icon={Mail} label="Email">
                  <a href={`mailto:${SITE.email}`} className="hover:underline">
                    {SITE.email}
                  </a>
                </ContactRow>
                <ContactRow icon={Phone} label="Call">
                  <a href={SITE.phoneHref} className="hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </ContactRow>
                <ContactRow icon={WhatsAppIcon} label="WhatsApp">
                  <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {SITE.whatsappDisplay}
                  </a>
                </ContactRow>
              </ul>

              <div className="mt-10 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                <p className="text-[14px] text-white/80">Prefer a quick chat? We typically reply within an hour.</p>
                <Button href={SITE.whatsappHref} variant="white" className="mt-4 w-full">
                  <WhatsAppIcon />
                  Message us on WhatsApp
                </Button>
                {SITE.bookingUrl && (
                  <Button href={SITE.bookingUrl} variant="ghost-light" className="mt-2.5 w-full">
                    <Calendar className="size-4" />
                    Schedule a Call
                  </Button>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-lg border border-white/15 bg-white/10 text-white/85 transition hover:border-white/40 hover:bg-white hover:text-brand"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
                  <CircleCheck className="size-8" />
                </span>
                <h3 className="mt-6 text-[26px] font-bold">Thanks — your request is in!</h3>
                <p className="mt-3 max-w-[380px] text-[16px] leading-relaxed">
                  Our team will review your business and reach out on WhatsApp within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[15px] font-semibold text-brand hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h3 className="text-[24px] font-bold tracking-[-0.02em]">Request your free business audit</h3>
                <p className="mt-2 text-[15px]">Takes less than a minute. No obligations, no spam.</p>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full Name" htmlFor="name">
                    <input id="name" name="name" required placeholder="e.g. Rahim Ahmed" className={inputCls} />
                  </Field>
                  <Field label="WhatsApp Number" htmlFor="whatsapp">
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      required
                      placeholder="+880 1XXX-XXXXXX"
                      className={inputCls}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Business / Facebook Page URL" htmlFor="url">
                      <input
                        id="url"
                        name="url"
                        required
                        placeholder="facebook.com/yourbusiness or yourwebsite.com"
                        className={inputCls}
                      />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Service Needed" htmlFor="service">
                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          required
                          defaultValue=""
                          className={`${inputCls} appearance-none pr-10 invalid:text-muted`}
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {SERVICE_OPTIONS.map((o) => (
                            <option key={o} value={o} className="text-navy">
                              {o}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
                      </div>
                    </Field>
                  </div>
                </div>

                {error && (
                  <p className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                    {error}
                  </p>
                )}

                <Button type="submit" size="lg" className="mt-8 w-full">
                  {submitting ? 'Submitting Request...' : 'Get My Free Audit'}
                  <ArrowRight />
                </Button>
                <p className="mt-4 text-center text-[13px] text-muted">
                  Your details stay private and are only used to prepare your audit.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
