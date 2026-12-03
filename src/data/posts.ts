import type { PostRecord } from '@/types/database'

export const CATEGORIES = ['All', 'AI & Tech News', 'Web & CRO', 'Digital Marketing', 'Growth Tips'] as const

export type Category = string

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }

export type Post = PostRecord & {
  image: string
  date: string
  readTime: string
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function formatPostDate(isoDate: string): string {
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return 'Recent'
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  const mins = Math.max(1, Math.round(words / 180))
  return `${mins} min read`
}

export function toPost(record: PostRecord): Post {
  return {
    ...record,
    image: record.cover_image || '/images/ai-marketing.jpg',
    date: formatPostDate(record.created_at),
    readTime: estimateReadTime(record.content || record.excerpt),
  }
}

export function parseContentToBlocks(content: string): Block[] {
  const blocks: Block[] = []
  const lines = content.replace(/\r\n/g, '\n').split('\n')
  let listItems: string[] = []
  let paragraphLines: string[] = []

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems })
      listItems = []
    }
  }

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({ type: 'p', text: paragraphLines.join(' ') })
      paragraphLines = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushList()
      flushParagraph()
      continue
    }

    if (line.startsWith('## ')) {
      flushList()
      flushParagraph()
      blocks.push({ type: 'h2', text: line.slice(3).trim() })
      continue
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph()
      listItems.push(line.slice(2).trim())
      continue
    }

    if (line.startsWith('> ')) {
      flushList()
      flushParagraph()
      const rawQuote = line.slice(2).trim()
      const dashIdx = rawQuote.lastIndexOf(' — ')
      if (dashIdx > 0) {
        blocks.push({
          type: 'quote',
          text: rawQuote.slice(0, dashIdx).trim(),
          cite: rawQuote.slice(dashIdx + 3).trim(),
        })
      } else {
        blocks.push({ type: 'quote', text: rawQuote })
      }
      continue
    }

    flushList()
    paragraphLines.push(line)
  }

  flushList()
  flushParagraph()
  return blocks
}

export function getBody(post: Pick<PostRecord, 'content'>): Block[] {
  return parseContentToBlocks(post.content)
}

const DEMO_RECORDS: PostRecord[] = [
  {
    id: 'demo-post-1',
    slug: 'ai-tools-transforming-digital-marketing-2026',
    title: 'How AI Tools Are Transforming Digital Marketing in 2026',
    excerpt:
      "From predictive audiences to AI-assisted creative testing, here's how modern teams are using AI to cut wasted spend and scale what actually converts.",
    category: 'AI & Tech News',
    cover_image: '/images/ai-marketing.jpg',
    published: true,
    featured: true,
    created_at: '2026-05-12T10:00:00Z',
    content: `AI stopped being a buzzword in marketing the moment it started moving the numbers that matter: cost per lead, return on ad spend and time-to-launch. In 2026, the brands growing fastest aren't the ones using the most AI tools — they're the ones using AI deliberately, inside a clear growth system.

At Tech Dots we run campaigns for e-commerce stores, real estate developers and service businesses across Bangladesh. Here's what we've seen work — and what's still mostly hype.

## Predictive audiences replace guesswork targeting

Platforms like Meta Advantage+ and Google Performance Max now learn from your first-party data faster than any manual audience setup. The job of a marketer has shifted from picking interests to feeding the algorithm high-quality conversion signals.

- Send server-side conversion events (Conversions API) so the platform optimises for real purchases and qualified leads.
- Upload offline conversions from your CRM or WhatsApp sales pipeline every week.
- Consolidate campaigns — fewer, larger ad sets give the AI enough data to learn.

## Creative testing at 10x the speed

Generative tools let a small team produce dozens of ad variations — hooks, headlines, backgrounds, formats — in a single afternoon. The winners still come from strategy: a sharp offer and a real customer insight. AI just helps you find them faster.

> AI amplifies whatever system you already have. If your offer and tracking are weak, it will simply help you waste money faster. — Tech Dots Growth Team

## Where to start this quarter

- Audit your tracking first — AI is only as smart as the signals it receives.
- Pick one channel and run a structured creative test with 6–10 AI-assisted variations.
- Automate your weekly report so decisions are made on data, not gut feel.`,
  },
  {
    id: 'demo-post-2',
    slug: 'high-converting-landing-page-elements',
    title: '6 Essential Elements of a High-Converting Landing Page',
    excerpt:
      'A clear promise, proof above the fold and a frictionless form — the six building blocks we use on every landing page we ship.',
    category: 'Web & CRO',
    cover_image: '/images/landing-page.jpg',
    published: true,
    featured: false,
    created_at: '2026-05-05T10:00:00Z',
    content: `Most landing pages don't fail because of design. They fail because visitors can't answer three questions within five seconds: What is this? Why should I trust it? What do I do next? Every high-converting page we build is engineered around those questions.

## 1. A headline that states the outcome

Lead with the result your customer wants, not your company name. "Get 3x more qualified property enquiries" beats "Welcome to our website" every single time.

## 2. Social proof above the fold

Reviews, client logos, ratings and real numbers reduce perceived risk instantly. Place at least one proof point next to your primary call to action.

## 3. One page, one goal

- Remove distracting top navigation on paid traffic pages.
- Repeat the same primary call to action across sections.
- Offer WhatsApp as a secondary, low-friction conversion path.

> Cutting a lead form from seven fields to four lifted conversion rate by 38% for one of our real estate clients. — Tech Dots CRO Report

## 4. Speed and tracking from day one

Most visitors browse on 4G mobile data. Aim for fast largest contentful paint, compress every image, and install your Meta Pixel, Conversions API and GA4 events before launch.`,
  },
  {
    id: 'demo-post-3',
    slug: 'scaling-meta-ads-without-increasing-cpa',
    title: 'Scaling Meta Ads Without Increasing CPA',
    excerpt:
      'Doubling budget usually doubles cost per acquisition. Here is the structured scaling framework we use to grow spend while keeping CPA stable.',
    category: 'Digital Marketing',
    cover_image: '/images/team-ads.jpg',
    published: true,
    featured: false,
    created_at: '2026-04-28T10:00:00Z',
    content: `You finally have a winning Meta campaign. Leads are flowing at a healthy cost — so you double the budget overnight. Three days later your CPA has jumped 60%. Sound familiar? Scaling is a different skill from launching, and it needs its own playbook.

## Scale vertically in controlled steps

Increase budgets by 15–20% every 48–72 hours instead of large jumps. This keeps the campaign out of a fresh learning phase and protects delivery stability.

## Scale horizontally with fresh creative

- Duplicate winning concepts into new formats: Reels, carousels and static.
- Test new hooks against the same offer to reach new pockets of your audience.
- Refresh creative every 2–3 weeks before frequency drives costs up.

> Budget is rarely the bottleneck when scaling. Creative volume and conversion tracking almost always are. — Tech Dots Performance Team

## Fix the back end of the funnel

As you scale, lead quality matters more than lead cost. Respond to every lead within minutes on WhatsApp and feed qualified-lead events back to Meta so it finds more people like your best customers.`,
  },
  {
    id: 'demo-post-4',
    slug: 'growth-playbook-smes-dhaka',
    title: 'A Practical Growth Playbook for SMEs in Dhaka',
    excerpt:
      'Limited budget, big ambitions. A step-by-step roadmap to build a predictable lead pipeline for small and growing businesses.',
    category: 'Growth Tips',
    cover_image: '/images/growth.jpg',
    published: true,
    featured: false,
    created_at: '2026-04-07T10:00:00Z',
    content: `Growing an SME in Dhaka means making every marketing taka count. Instead of spreading a modest budget across five disconnected channels, build one reliable acquisition loop first.

## Start with one offer and one channel

- Define a clear, irresistible entry offer such as a free audit, sample pack, or consultation.
- Pair high-intent Meta or Google Search ads with a fast WhatsApp and landing page funnel.
- Track cost per qualified enquiry every single week.

> Growth is rarely one big breakthrough. It is a series of small, measured improvements that compound. — Tech Dots Editorial`,
  },
]

export const POSTS: Post[] = DEMO_RECORDS.map(toPost)
