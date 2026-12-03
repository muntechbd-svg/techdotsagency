import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/lib/router'
import { POSTS, type Post } from '@/data/posts'
import { fetchPublishedPosts } from '@/lib/api'
import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import BlogCard from '@/components/blog/BlogCard'

export default function BlogPreview() {
  const [posts, setPosts] = useState<Post[]>(POSTS)

  useEffect(() => {
    let active = true
    fetchPublishedPosts().then(({ data }) => {
      if (active) setPosts(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="insights" className="border-t border-line bg-surface py-24 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="From the Blog"
            title="Latest Tech News & Marketing Insights"
            description="Practical playbooks on ads, websites and growth — written by the team running the campaigns."
          />
          <Link
            to="/blog"
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-brand"
          >
            Explore All Articles
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Container>
    </section>
  )
}
