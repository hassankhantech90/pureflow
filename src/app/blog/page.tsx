import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { blogPosts } from '@/data/blog-posts'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Duct Cleaning Tips & Air Quality Guides',
  description: 'Practical guides on duct cleaning, indoor air quality, dryer vent safety, and HVAC maintenance from the PureFlow Duct Care team.',
}

export default function BlogPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Resources</span>
          <h1 className="text-white text-4xl font-bold">Blog</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Practical tips on indoor air quality, HVAC maintenance, and everything in between.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="Articles" title="Latest Posts" centered />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-[#F3F9FC] rounded-lg border border-slate-100 hover:border-[#168BD2]/20 hover:shadow-card transition-all overflow-hidden"
              >
                <div className={`h-44 ${post.imagePlaceholder} flex items-center justify-center`}>
                  <span className="text-slate-400 text-xs">Blog image placeholder</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-[#168BD2] bg-[#168BD2]/10 px-2 py-0.5 rounded">{post.category}</span>
                    <span className="text-slate-400 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>
                  <h2 className="text-[#0B2942] font-semibold text-base leading-snug mb-2 group-hover:text-[#168BD2] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-[#168BD2] text-sm font-medium group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
