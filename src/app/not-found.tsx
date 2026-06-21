import type { Metadata } from 'next'
import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F3F9FC] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <span className="text-7xl font-bold text-[#168BD2]/20 block mb-4">404</span>
        <h1 className="text-[#0B2942] text-2xl font-bold mb-3">Page Not Found</h1>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          The page you are looking for does not exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#168BD2] hover:bg-[#1279b8] text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 hover:border-[#168BD2] text-[#0B2942] hover:text-[#168BD2] text-sm font-medium rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}
