import { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blog-posts'

const BASE = 'https://pureflowductcare.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/residential`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/commercial`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/dryer-vent`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/furnace-cleaning`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/service-areas`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/before-after`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/reviews`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/faq`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${BASE}/contact`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/free-quote`, priority: 0.9, changeFrequency: 'monthly' as const },
  ].map((p) => ({ ...p, lastModified: new Date() }))

  const blogPages = blogPosts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...blogPages]
}
