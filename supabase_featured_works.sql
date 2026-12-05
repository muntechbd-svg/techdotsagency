-- Tech Dots Agency — Standalone Featured Works Table, RLS Policies, Grants & Seed Data
-- Safe to run directly in Supabase SQL Editor without modifying existing tables.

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

alter table public.featured_works enable row level security;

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

grant usage on schema public to anon, authenticated;
grant select on public.featured_works to anon;
grant select, insert, update, delete on public.featured_works to authenticated;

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
