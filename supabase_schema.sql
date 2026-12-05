-- Tech Dots Agency — Supabase Database Schema, RLS Policies, Storage & Starter Seed Data
-- Run this script in the Supabase SQL Editor.

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. TABLES
-- ============================================================================

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  category text not null default 'Digital Marketing',
  cover_image text not null default '/images/ai-marketing.jpg',
  published boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Performance Marketing',
  description text not null default '',
  price_text text not null default '',
  features text[] not null default '{}',
  featured boolean not null default false,
  sort_order integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp text not null,
  business_url text not null,
  service text not null,
  status text not null default 'new' check (status in ('new', 'contacted')),
  created_at timestamptz not null default now()
);

create table if not exists public.featured_works (
  id uuid primary key default gen_random_uuid(),
  category text not null default '',
  title text not null,
  description text not null default '',
  image_url text,
  metric_primary text not null default '',
  metric_secondary text not null default '',
  project_url text,
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 2. UPDATED_AT TRIGGER
-- ============================================================================

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 3. ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.posts enable row level security;
alter table public.services enable row level security;
alter table public.bookings enable row level security;
alter table public.featured_works enable row level security;

-- Posts policies
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts for select
  using (published = true);

drop policy if exists "Authenticated users can manage posts" on public.posts;
create policy "Authenticated users can manage posts"
  on public.posts for all
  to authenticated
  using (true)
  with check (true);

-- Services policies
drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
  on public.services for select
  using (true);

drop policy if exists "Authenticated users can manage services" on public.services;
create policy "Authenticated users can manage services"
  on public.services for all
  to authenticated
  using (true)
  with check (true);

-- Bookings policies
drop policy if exists "Anyone can submit a consultation booking" on public.bookings;
create policy "Anyone can submit a consultation booking"
  on public.bookings for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated users can view bookings" on public.bookings;
create policy "Authenticated users can view bookings"
  on public.bookings for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can update bookings" on public.bookings;
create policy "Authenticated users can update bookings"
  on public.bookings for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete bookings" on public.bookings;
create policy "Authenticated users can delete bookings"
  on public.bookings for delete
  to authenticated
  using (true);

-- Featured Works policies
drop policy if exists "Public can read published featured works" on public.featured_works;
create policy "Public can read published featured works"
  on public.featured_works for select
  using (is_published = true);

drop policy if exists "Authenticated users can manage featured works" on public.featured_works;
create policy "Authenticated users can manage featured works"
  on public.featured_works for all
  to authenticated
  using (true)
  with check (true);

-- Table & schema grants for Supabase anon / authenticated roles
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon;
grant select on public.services to anon;
grant select on public.featured_works to anon;
grant insert on public.bookings to anon;
grant select, insert, update, delete on public.posts, public.services, public.bookings, public.featured_works to authenticated;

-- ============================================================================
-- 4. STORAGE BUCKET ('media') & POLICIES
-- ============================================================================

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view media files" on storage.objects;
create policy "Public can view media files"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "Authenticated users can upload media files" on storage.objects;
create policy "Authenticated users can upload media files"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media');

drop policy if exists "Authenticated users can update media files" on storage.objects;
create policy "Authenticated users can update media files"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media');

drop policy if exists "Authenticated users can delete media files" on storage.objects;
create policy "Authenticated users can delete media files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media');

-- ============================================================================
-- 5. STARTER SEED DATA (matches existing demo content)
-- ============================================================================

insert into public.services (title, category, description, price_text, features, featured, sort_order)
select * from (
  values
    (
      'Performance Marketing',
      'Performance Marketing',
      'Paid campaigns engineered around cost per lead and return on ad spend — not vanity metrics.',
      '৳18,000 / mo',
      array['Meta & Facebook Ads', 'PPC Campaigns', 'Boosting', 'Conversion Rate Optimization'],
      true,
      1
    ),
    (
      'Web Design & Development',
      'Web Design & Development',
      'Fast, mobile-first websites built to turn ad traffic and visitors to enquiries and sales.',
      'Starting at ৳25,000',
      array['High-Converting Landing Pages', 'E-Commerce', 'Corporate Websites', 'Real Estate Websites'],
      false,
      2
    ),
    (
      'Social Media & Creative',
      'Social Media & Creative',
      'Consistent, on-brand content and ad creative that builds trust and stops the scroll.',
      '৳15,000 / mo',
      array['Full Social Media Management', 'Content Strategy', 'Brand Graphic Design', 'Ad Creative Design'],
      false,
      3
    ),
    (
      'SEO, ORM & Analytics',
      'SEO, ORM & Analytics',
      'Long-term visibility, a spotless reputation and reporting that shows exactly what is working.',
      '৳16,000 / mo',
      array['Search Engine Optimization', 'Email Marketing', 'Online Reputation Management', 'Reporting'],
      false,
      4
    )
) as seed(title, category, description, price_text, features, featured, sort_order)
where not exists (select 1 from public.services);

insert into public.featured_works (
  category,
  title,
  description,
  image_url,
  metric_primary,
  metric_secondary,
  project_url,
  display_order,
  is_published
)
select * from (
  values
    (
      'E-Commerce Storefront',
      'D2C fashion store rebuilt for mobile sales',
      'A fast Shopify-style storefront with simplified checkout and cash-on-delivery clarity.',
      null::text,
      '+180% Online Sales',
      '1.9s Load Time',
      null::text,
      1,
      true
    ),
    (
      'High-Converting Landing Page',
      'Real estate lead page that fills the pipeline',
      'A focused, proof-first landing page connected to Meta Lead Ads and WhatsApp follow-up.',
      null::text,
      '12.4% Conv. Rate',
      '-41% Cost per Lead',
      null::text,
      2,
      true
    ),
    (
      'Meta Ads Lead-Gen Case Study',
      'Scaling a service brand on Facebook & Instagram',
      'Structured creative testing and Conversions API tracking to scale spend profitably.',
      null::text,
      '+215% Leads',
      '4.2x ROAS',
      null::text,
      3,
      true
    )
) as seed(category, title, description, image_url, metric_primary, metric_secondary, project_url, display_order, is_published)
where not exists (select 1 from public.featured_works);

insert into public.posts (slug, title, excerpt, category, cover_image, published, featured, created_at, content)
values
  (
    'ai-tools-transforming-digital-marketing-2026',
    'How AI Tools Are Transforming Digital Marketing in 2026',
    'From predictive audiences to AI-assisted creative testing, here''s how modern teams are using AI to cut wasted spend and scale what actually converts.',
    'AI & Tech News',
    '/images/ai-marketing.jpg',
    true,
    true,
    '2026-05-12T10:00:00Z',
    $post1$AI stopped being a buzzword in marketing the moment it started moving the numbers that matter: cost per lead, return on ad spend and time-to-launch. In 2026, the brands growing fastest aren't the ones using the most AI tools — they're the ones using AI deliberately, inside a clear growth system.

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
- Automate your weekly report so decisions are made on data, not gut feel.$post1$
  ),
  (
    'high-converting-landing-page-elements',
    '6 Essential Elements of a High-Converting Landing Page',
    'A clear promise, proof above the fold and a frictionless form — the six building blocks we use on every landing page we ship.',
    'Web & CRO',
    '/images/landing-page.jpg',
    true,
    false,
    '2026-05-05T10:00:00Z',
    $post2$Most landing pages don't fail because of design. They fail because visitors can't answer three questions within five seconds: What is this? Why should I trust it? What do I do next? Every high-converting page we build is engineered around those questions.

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

Most visitors browse on 4G mobile data. Aim for fast largest contentful paint, compress every image, and install your Meta Pixel, Conversions API and GA4 events before launch.$post2$
  ),
  (
    'scaling-meta-ads-without-increasing-cpa',
    'Scaling Meta Ads Without Increasing CPA',
    'Doubling budget usually doubles cost per acquisition. Here is the structured scaling framework we use to grow spend while keeping CPA stable.',
    'Digital Marketing',
    '/images/team-ads.jpg',
    true,
    false,
    '2026-04-28T10:00:00Z',
    $post3$You finally have a winning Meta campaign. Leads are flowing at a healthy cost — so you double the budget overnight. Three days later your CPA has jumped 60%. Sound familiar? Scaling is a different skill from launching, and it needs its own playbook.

## Scale vertically in controlled steps

Increase budgets by 15–20% every 48–72 hours instead of large jumps. This keeps the campaign out of a fresh learning phase and protects delivery stability.

## Scale horizontally with fresh creative

- Duplicate winning concepts into new formats: Reels, carousels and static.
- Test new hooks against the same offer to reach new pockets of your audience.
- Refresh creative every 2–3 weeks before frequency drives costs up.

> Budget is rarely the bottleneck when scaling. Creative volume and conversion tracking almost always are. — Tech Dots Performance Team

## Fix the back end of the funnel

As you scale, lead quality matters more than lead cost. Respond to every lead within minutes on WhatsApp and feed qualified-lead events back to Meta so it finds more people like your best customers.$post3$
  ),
  (
    'growth-playbook-smes-dhaka',
    'A Practical Growth Playbook for SMEs in Dhaka',
    'Limited budget, big ambitions. A step-by-step roadmap to build a predictable lead pipeline for small and growing businesses.',
    'Growth Tips',
    '/images/growth.jpg',
    true,
    false,
    '2026-04-07T10:00:00Z',
    $post4$Growing an SME in Dhaka means making every marketing taka count. Instead of spreading a modest budget across five disconnected channels, build one reliable acquisition loop first.

## Start with one offer and one channel

- Define a clear, irresistible entry offer such as a free audit, sample pack, or consultation.
- Pair high-intent Meta or Google Search ads with a fast WhatsApp and landing page funnel.
- Track cost per qualified enquiry every single week.

> Growth is rarely one big breakthrough. It is a series of small, measured improvements that compound. — Tech Dots Editorial$post4$
  )
on conflict (slug) do nothing;
