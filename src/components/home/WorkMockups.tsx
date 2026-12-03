import type { ReactNode } from 'react'
import { Heart, MessageCircle, ShoppingBag, Star } from 'lucide-react'
import { LogoMark } from '@/components/ui/Logo'

function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-slate-300" />
          <span className="size-1.5 rounded-full bg-slate-300" />
          <span className="size-1.5 rounded-full bg-slate-300" />
        </span>
        <span className="mx-auto rounded bg-white px-6 py-0.5 text-[8px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  )
}

const bar = (w: string, c = 'bg-slate-200') => <span className={`block h-1.5 rounded-full ${c}`} style={{ width: w }} />

export function EcommerceMock() {
  return (
    <BrowserFrame url="shop.yourbrand.com">
      <div className="flex items-center justify-between px-3 py-2">
        <span className="font-display text-[9px] font-bold text-navy">LUMEN</span>
        <span className="flex gap-2">
          {bar('18px')}
          {bar('18px')}
          {bar('18px')}
        </span>
        <ShoppingBag className="size-3 text-navy" />
      </div>
      <div className="mx-3 flex items-center justify-between rounded-md bg-brand px-3 py-3">
        <div className="space-y-1.5">
          <span className="block text-[9px] font-bold text-white">Summer Collection</span>
          {bar('54px', 'bg-white/50')}
          <span className="mt-1 inline-block rounded bg-white px-1.5 py-0.5 text-[7px] font-semibold text-brand">Shop now</span>
        </div>
        <span className="size-10 rounded-full bg-white/20 ring-4 ring-white/10" />
      </div>
      <div className="grid grid-cols-4 gap-2 p-3">
        {['bg-brand-soft', 'bg-cyan-50', 'bg-slate-100', 'bg-brand-soft'].map((c, i) => (
          <div key={i} className="space-y-1">
            <div className={`aspect-square rounded ${c}`} />
            {bar('80%')}
            <span className="block text-[7px] font-semibold text-navy">৳{(i + 2) * 450}</span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

export function LandingMock() {
  return (
    <BrowserFrame url="offer.yourbrand.com">
      <div className="grid grid-cols-5 gap-3 p-3">
        <div className="col-span-3 space-y-2 pt-1">
          <span className="inline-block rounded-full bg-brand-soft px-1.5 py-0.5 text-[6px] font-semibold text-brand">Limited offer</span>
          <p className="font-display text-[11px] leading-tight font-bold text-navy">
            Book your dream apartment in Mirpur
          </p>
          {bar('90%')}
          {bar('70%')}
          <div className="flex items-center gap-0.5 pt-1 text-brand">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-2 fill-current" />
            ))}
            <span className="ml-1 text-[6px] text-muted">4.9 · 200+ families</span>
          </div>
        </div>
        <div className="col-span-2 space-y-1.5 rounded-md border border-line p-2 shadow-sm">
          <span className="block text-[7px] font-semibold text-navy">Get a call back</span>
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-3 rounded-sm border border-line bg-surface" />
          ))}
          <span className="block rounded-sm bg-brand py-1 text-center text-[6px] font-semibold text-white">Submit</span>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-line">
        {[
          ['12.4%', 'Conv. rate'],
          ['1.8s', 'Load time'],
          ['-41%', 'CPL'],
        ].map(([v, l], i) => (
          <div key={l} className={`px-3 py-2 ${i ? 'border-l border-line' : ''}`}>
            <span className="block font-display text-[10px] font-bold text-navy">{v}</span>
            <span className="text-[7px] text-muted">{l}</span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

const LEAD_BARS = [28, 34, 31, 45, 52, 61, 74, 88]

export function AdsCaseMock() {
  return (
    <div className="grid grid-cols-5 gap-3">
      <div className="col-span-3 overflow-hidden rounded-lg border border-line bg-white shadow-card">
        <div className="flex items-center gap-1.5 px-2.5 py-2">
          <LogoMark className="size-4" />
          <div>
            <span className="block text-[7px] font-semibold text-navy">Your Brand</span>
            <span className="block text-[6px] text-muted">Sponsored</span>
          </div>
        </div>
        <div className="relative mx-2.5 aspect-[4/3] overflow-hidden rounded bg-gradient-to-br from-brand to-cyan-500">
          <span className="absolute top-2 left-2 text-[9px] leading-tight font-bold text-white">
            Free consultation
            <br />
            this week only
          </span>
          <span className="absolute -right-3 -bottom-3 size-12 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center justify-between px-2.5 py-2">
          <span className="flex gap-1.5 text-muted">
            <Heart className="size-2.5" />
            <MessageCircle className="size-2.5" />
          </span>
          <span className="rounded bg-brand px-1.5 py-0.5 text-[6px] font-semibold text-white">Get Quote</span>
        </div>
      </div>
      <div className="col-span-2 flex flex-col rounded-lg border border-line bg-white p-2.5 shadow-card">
        <span className="text-[7px] font-medium text-muted">Monthly leads</span>
        <span className="font-display text-[14px] font-bold text-navy">+215%</span>
        <div className="mt-auto flex h-16 items-end gap-1">
          {LEAD_BARS.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === LEAD_BARS.length - 1 ? 'bg-brand' : 'bg-brand/25'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
