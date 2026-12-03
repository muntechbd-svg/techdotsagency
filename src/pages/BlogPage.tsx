import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock, Search, X } from 'lucide-react'
import { Link } from '@/lib/router'
import { CATEGORIES, POSTS, type Category, type Post } from '@/data/posts'
import { fetchPublishedPosts } from '@/lib/api'
import Container from '@/components/ui/Container'
import BlogCard from '@/components/blog/BlogCard'
import NewsletterBand from '@/components/blog/NewsletterBand'
import { CategoryTag, Eyebrow } from '@/components/ui/Badge'

const PER_PAGE = 6

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>(POSTS)
  const [category, setCategory] = useState<'All' | Category>('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    document.title = 'Insights & Tech News — Tech Dots Blog'
    let active = true
    fetchPublishedPosts().then(({ data }) => {
      if (active) setPosts(data)
    })
    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(() => {
    const set = new Set<string>(CATEGORIES)
    posts.forEach((p) => {
      if (p.category) set.add(p.category)
    })
    return Array.from(set)
  }, [posts])

  const featured = useMemo(() => posts.find((p) => p.featured) ?? posts[0] ?? null, [posts])
  const showFeatured = Boolean(featured) && category === 'All' && !query.trim()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      if (showFeatured && featured && p.slug === featured.slug) return false
      if (category !== 'All' && p.category !== category) return false
      if (q && !`${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [posts, category, query, showFeatured, featured])

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const current = Math.min(page, totalPages)
  const visible = results.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const goTo = (n: number) => {
    setPage(n)
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Editorial header */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_90%_at_50%_0%,black,transparent_80%)]"
        />
        <Container className="relative py-16 text-center lg:py-20">
          <Eyebrow>The Tech Dots Journal</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-[760px] text-[40px] leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[52px]">
            Tech Dots Insights & <span className="text-brand">Tech News</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-relaxed">
            Actionable playbooks on performance marketing, websites, AI and growth — straight from the team running
            the campaigns.
          </p>

          <div className="relative mx-auto mt-9 max-w-[560px]">
            <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Search articles, topics or tools…"
              aria-label="Search articles"
              className="h-14 w-full rounded-2xl border border-line bg-white pr-12 pl-13 text-[15px] text-navy shadow-card outline-none placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-4 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-surface text-body hover:text-navy"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
            {categories.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(c)
                    setPage(1)
                  }}
                  className={`h-10 rounded-full px-5 text-[14px] font-medium transition ${active ? 'bg-brand text-white shadow-brand' : 'border border-line bg-white text-body hover:border-brand/40 hover:text-brand'}`}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Featured article */}
      {showFeatured && featured && current === 1 && (
        <section className="pt-16">
          <Container>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white transition hover:shadow-card lg:grid-cols-12"
            >
              <div className="relative aspect-video overflow-hidden lg:col-span-7">
                <img
                  src={featured.image}
                  alt=""
                  className="size-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute top-5 left-5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-navy shadow-sm backdrop-blur">
                  Featured Article
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
                  <CategoryTag>{featured.category}</CategoryTag>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="size-3.5" /> {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" /> {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-5 text-[28px] leading-[1.18] font-bold tracking-[-0.03em] transition-colors group-hover:text-brand sm:text-[32px]">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed">{featured.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
                  Read Article
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* Grid */}
      <section id="articles" className="py-16 lg:pb-24">
        <Container>
          <div className="flex items-end justify-between border-b border-line pb-5">
            <h2 className="text-[22px] font-bold">
              {query.trim() ? `Results for “${query.trim()}”` : category === 'All' ? 'Latest Articles' : category}
            </h2>
            <p className="text-[14px] text-muted">
              {results.length} article{results.length === 1 ? '' : 's'}
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
              <Search className="mx-auto size-8 text-muted" />
              <p className="mt-4 font-display text-[18px] font-bold text-navy">No articles found</p>
              <p className="mt-2 text-[15px]">Try a different keyword or browse all categories.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
                className="mt-5 text-[15px] font-semibold text-brand hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <nav className="mt-14 flex items-center justify-between border-t border-line pt-8" aria-label="Pagination">
              <button
                type="button"
                disabled={current === 1}
                onClick={() => goTo(current - 1)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-[14px] font-medium text-navy transition hover:border-brand/40 disabled:pointer-events-none disabled:opacity-40"
              >
                <ChevronLeft className="size-4" /> Previous
              </button>
              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => goTo(n)}
                    aria-current={n === current ? 'page' : undefined}
                    className={`size-10 rounded-lg text-[14px] font-semibold transition ${n === current ? 'bg-brand text-white' : 'text-body hover:bg-surface'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={current === totalPages}
                onClick={() => goTo(current + 1)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-[14px] font-medium text-navy transition hover:border-brand/40 disabled:pointer-events-none disabled:opacity-40"
              >
                Next <ChevronRight className="size-4" />
              </button>
            </nav>
          )}
        </Container>
      </section>

      <NewsletterBand />
    </>
  )
}
