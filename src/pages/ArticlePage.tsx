import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Calendar, Check, ChevronRight, Clock, Link2, Quote } from 'lucide-react'
import { Link } from '@/lib/router'
import { SITE } from '@/config/site'
import { POSTS, getBody, slugify, type Block, type Post } from '@/data/posts'
import { fetchPostBySlug, fetchPublishedPosts } from '@/lib/api'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import BlogCard from '@/components/blog/BlogCard'
import NodePattern from '@/components/ui/NodePattern'
import { LogoMark } from '@/components/ui/Logo'
import { CategoryTag } from '@/components/ui/Badge'
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons'

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={slugify(block.text)} className="mt-12 mb-4 text-[28px] leading-tight font-bold tracking-[-0.025em]">
          {block.text}
        </h2>
      )
    case 'p':
      return <p className="mb-6 text-[18px] leading-[1.8] text-body">{block.text}</p>
    case 'list':
      return (
        <ul className="mb-8 space-y-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 text-[18px] leading-[1.7] text-body">
              <span className="mt-[7px] grid size-5 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                <Check className="size-3" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="relative my-10 rounded-2xl border border-line bg-surface py-8 pr-8 pl-10">
          <span className="absolute top-8 bottom-8 left-0 w-1 rounded-r-full bg-brand" />
          <Quote className="size-7 fill-brand/10 text-brand" />
          <p className="mt-4 font-display text-[22px] leading-[1.45] font-semibold tracking-[-0.015em] text-navy">
            {block.text}
          </p>
          {block.cite && <footer className="mt-4 text-[14px] font-medium text-muted">— {block.cite}</footer>}
        </blockquote>
      )
  }
}

function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const enc = encodeURIComponent
  const btn =
    'grid size-9 place-items-center rounded-lg border border-line text-body transition hover:border-brand hover:text-brand'
  return (
    <div className="flex items-center gap-2">
      <a
        className={btn}
        aria-label="Share on Facebook"
        target="_blank"
        rel="noreferrer"
        href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
      >
        <FacebookIcon className="size-4" />
      </a>
      <a
        className={btn}
        aria-label="Share on LinkedIn"
        target="_blank"
        rel="noreferrer"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
      >
        <LinkedInIcon className="size-4" />
      </a>
      <a
        className={btn}
        aria-label="Share on WhatsApp"
        target="_blank"
        rel="noreferrer"
        href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
      >
        <WhatsAppIcon className="size-4" />
      </a>
      <button
        type="button"
        className={btn}
        aria-label="Copy link"
        onClick={() => {
          navigator.clipboard?.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          })
        }}
      >
        {copied ? <Check className="size-4 text-brand" /> : <Link2 className="size-4" />}
      </button>
    </div>
  )
}

export default function ArticlePage({ slug }: { slug: string }) {
  const initialPost = POSTS.find((p) => p.slug === slug) ?? null
  const [post, setPost] = useState<Post | null>(initialPost)
  const [allPosts, setAllPosts] = useState<Post[]>(POSTS)
  const [loading, setLoading] = useState(!initialPost)

  useEffect(() => {
    let active = true
    Promise.all([fetchPostBySlug(slug), fetchPublishedPosts()])
      .then(([found, list]) => {
        if (!active) return
        setPost(found)
        setAllPosts(list.data)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  useEffect(() => {
    document.title = post ? `${post.title} — Tech Dots Blog` : 'Article not found — Tech Dots'
  }, [post])

  if (loading) {
    return (
      <Container className="py-32 text-center">
        <p className="text-[16px] text-muted">Loading article…</p>
      </Container>
    )
  }

  if (!post) {
    return (
      <Container className="py-32 text-center">
        <h1 className="text-[36px] font-bold">Article not found</h1>
        <p className="mt-3">The article you're looking for may have moved.</p>
        <Button href="/blog" className="mt-8">
          <ArrowLeft /> Back to the Blog
        </Button>
      </Container>
    )
  }

  const body = getBody(post)
  const headings = body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')
  const related = [
    ...allPosts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...allPosts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3)

  return (
    <>
      <article>
        {/* Header */}
        <header className="relative overflow-hidden">
          <div
            aria-hidden
            className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_0%,black,transparent_75%)]"
          />
          <Container className="relative pt-10 pb-12 lg:pt-14">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[14px] text-muted">
              <Link to="/" className="transition hover:text-brand">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <Link to="/blog" className="transition hover:text-brand">
                Blog
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="text-body">{post.category}</span>
              <ChevronRight className="hidden size-3.5 sm:block" />
              <span className="hidden max-w-[320px] truncate font-medium text-navy sm:block">{post.title}</span>
            </nav>

            <div className="mx-auto mt-12 max-w-[860px] text-center">
              <CategoryTag>{post.category}</CategoryTag>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-[48px] lg:text-[54px]">
                {post.title}
              </h1>
              <p className="mx-auto mt-5 max-w-[680px] text-[18px] leading-relaxed">{post.excerpt}</p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] text-body">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1 pr-4 pl-1">
                  <LogoMark className="size-7" />
                  <span>
                    By <span className="font-semibold text-navy">Tech Dots Editorial</span>
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4 text-muted" /> {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-muted" /> {post.readTime}
                </span>
              </div>
            </div>
          </Container>
        </header>

        {/* Featured image */}
        <Container>
          <div className="aspect-video overflow-hidden rounded-3xl border border-line bg-surface">
            <img src={post.image} alt="" className="size-full object-cover" />
          </div>
        </Container>

        {/* Body + sidebar */}
        <Container className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="min-w-0 lg:col-span-8 lg:pr-8">
            <div className="max-w-[760px]">
              {body.map((b, i) => (
                <ArticleBlock key={i} block={b} />
              ))}

              <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <LogoMark className="size-11" />
                  <div>
                    <p className="font-display font-bold text-navy">Tech Dots Editorial</p>
                    <p className="text-[14px]">Growth marketers, developers & designers in Mirpur, Dhaka.</p>
                  </div>
                </div>
                <ShareButtons title={post.title} />
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="relative overflow-hidden rounded-2xl bg-brand p-7 text-white">
                <NodePattern className="pointer-events-none absolute -right-28 -bottom-20 w-[420px] text-white/10" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[12px] font-semibold">
                    <span className="size-1.5 rounded-full bg-accent" /> Free · No obligation
                  </span>
                  <h3 className="mt-5 text-[22px] leading-snug font-bold text-white">
                    Need Help Growing Your Business? Get a Free Audit
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                    We'll review your ads, website and tracking — and send a clear action plan within 24 hours.
                  </p>
                  <Button href="/#contact" variant="white" className="mt-6 w-full">
                    Get My Free Audit <ArrowRight />
                  </Button>
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 text-[14px] font-medium text-white/85 hover:text-white"
                  >
                    <WhatsAppIcon className="size-4" /> Or chat on WhatsApp
                  </a>
                </div>
              </div>

              {headings.length > 0 && (
                <nav className="rounded-2xl border border-line bg-surface p-6" aria-label="Table of contents">
                  <p className="text-[12px] font-semibold tracking-[0.14em] text-navy uppercase">In this article</p>
                  <ol className="mt-4 space-y-1">
                    {headings.map((h, i) => (
                      <li key={h.text}>
                        <a
                          href={`#${slugify(h.text)}`}
                          onClick={(e) => {
                            e.preventDefault()
                            document.getElementById(slugify(h.text))?.scrollIntoView({ behavior: 'smooth' })
                          }}
                          className="flex gap-3 rounded-lg px-2 py-2 text-[14px] leading-snug text-body transition hover:bg-white hover:text-brand"
                        >
                          <span className="font-display font-semibold text-slate-300">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </aside>
        </Container>
      </article>

      {/* Related */}
      <section className="border-t border-line bg-surface py-20 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] sm:text-[32px]">Related Articles</h2>
            <Link to="/blog" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
              View all <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
