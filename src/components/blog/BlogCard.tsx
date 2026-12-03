import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/lib/router'
import { CategoryTag } from '@/components/ui/Badge'
import type { Post } from '@/data/posts'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card"
    >
      <div className="relative aspect-video overflow-hidden bg-surface">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <CategoryTag className="self-start">{post.category}</CategoryTag>
        <h3 className="mt-4 line-clamp-2 text-[19px] leading-snug font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
          {post.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-body">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-[13px] text-muted">
          <span>
            {post.date} <span className="mx-1.5">•</span> {post.readTime}
          </span>
          <ArrowUpRight className="size-4 text-brand opacity-0 transition group-hover:opacity-100" />
        </div>
      </div>
    </Link>
  )
}
