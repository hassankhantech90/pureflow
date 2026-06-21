import type { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import FinalCTA from '@/components/sections/FinalCTA'
import { Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Customer Reviews',
  description: 'Read real customer reviews for PureFlow Duct Care. Honest feedback from homeowners and businesses across Canada and the United States.',
}

const reviews = [
  { name: 'M. T.', location: 'Toronto, ON', service: 'Residential Duct Cleaning', text: 'Very thorough job. The technician explained everything clearly and showed me the before and after results on camera. Booking was easy and they arrived on time.', rating: 5 },
  { name: 'J. R.', location: 'Calgary, AB', service: 'Dryer Vent + Duct Cleaning', text: 'We had our dryer vent and all the ducts done at the same time. The team was professional and left the place spotless. Our dryer is working much better now.', rating: 5 },
  { name: 'S. K.', location: 'Detroit, MI', service: 'Commercial Duct Cleaning', text: 'Great service from start to finish. Competitive pricing and no pressure tactics. Would definitely book again for our annual maintenance.', rating: 5 },
  { name: 'L. M.', location: 'Vancouver, BC', service: 'Residential Duct Cleaning', text: 'Booked online, got a confirmation within an hour, and the technician showed up on time. Clean work and a clear service report at the end. Exactly what you want.', rating: 5 },
  { name: 'D. H.', location: 'Edmonton, AB', service: 'Furnace Cleaning', text: 'Furnace had not been cleaned in years. The technician was knowledgeable and walked me through everything. Happy with the result.', rating: 5 },
  { name: 'P. N.', location: 'Buffalo, NY', service: 'Residential Duct Cleaning', text: 'Easy booking process and fair pricing. The crew was respectful of our home and left no mess behind. Will recommend.', rating: 5 },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <>
      <div className="bg-[#0B2942] pt-32 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#27C5C3] mb-3 block">Testimonials</span>
          <h1 className="text-white text-4xl font-bold">Customer Reviews</h1>
          <p className="text-blue-200 mt-3 max-w-lg text-base">
            Real feedback from homeowners and property managers who trust PureFlow Duct Care.
          </p>
        </div>
      </div>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading label="What Clients Say" title="Honest Reviews from Real Customers" centered />
          <p className="text-center text-slate-500 text-xs mt-2 mb-10">
            These are representative customer experiences. We do not publish inflated or fabricated reviews.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <div key={i} className="bg-[#F3F9FC] rounded-lg p-6 border border-slate-100">
                <Stars count={r.rating} />
                <p className="text-slate-600 text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
                <div className="border-t border-slate-200 pt-4 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#168BD2]/15 flex items-center justify-center text-[#168BD2] text-xs font-semibold shrink-0">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#0B2942] text-xs font-semibold">{r.name}</p>
                    <p className="text-slate-400 text-xs">{r.location} · {r.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
