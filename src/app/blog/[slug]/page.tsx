import type { Metadata } from 'next'
import { blogPosts } from '@/data/blog-posts'
import { notFound } from 'next/navigation'
import FinalCTA from '@/components/sections/FinalCTA'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-3xl mx-auto px-4">
          <Link href="/blog" className="inline-flex items-center gap-2 text-blue-300 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <span className="text-xs font-medium text-[#27C5C3] bg-[#27C5C3]/15 px-2 py-0.5 rounded mb-4 inline-block">
            {post.category}
          </span>
          <h1 className="text-white text-3xl font-bold leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 mt-4 text-blue-300 text-xs">
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
          </div>
        </div>
      </div>

      <article className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4">
          {/* Image placeholder */}
          <div className={`${post.imagePlaceholder} h-56 rounded-lg flex items-center justify-center mb-10 border border-slate-200`}>
            <span className="text-slate-400 text-sm">Replace with featured image</span>
          </div>

          {/* Placeholder content */}
          <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed space-y-4">
            <p className="text-base text-slate-600">{post.excerpt}</p>
            <p>
              This is placeholder content for the blog post. Replace this section with the full article text once content is ready.
              The slug for this post is <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{post.slug}</code>.
            </p>
            <h2 className="text-[#0B2942] text-xl font-semibold mt-6">Section Heading</h2>
            <p>
              Add your article content here. Each blog post should be at least 600–800 words for good SEO performance.
              Focus on answering the question implied by the title, and include relevant keywords naturally.
            </p>
            <h2 className="text-[#0B2942] text-xl font-semibold">Another Section</h2>
            <p>
              More article content goes here. Use a clear, professional tone and break up longer sections with subheadings.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200">
            <p className="text-[#0B2942] font-semibold text-sm mb-1">Need help with your HVAC system?</p>
            <p className="text-slate-500 text-sm mb-4">Book a free quote and our team will get back to you promptly.</p>
            <Link href="/free-quote" className="inline-flex px-6 py-2.5 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </article>

      <FinalCTA />
    </>
  )
}
