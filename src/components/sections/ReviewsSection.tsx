import SectionHeading from '@/components/ui/SectionHeading'
import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'M. T.',
    location: 'Toronto, ON',
    text: 'Very thorough job. The technician explained everything clearly and showed me the before and after results on camera. Booking was easy and they arrived on time.',
    rating: 5,
  },
  {
    name: 'J. R.',
    location: 'Calgary, AB',
    text: 'We had our dryer vent and all the ducts done at the same time. The team was professional and left the place spotless. Noticed our dryer is working much better now.',
    rating: 5,
  },
  {
    name: 'S. K.',
    location: 'Detroit, MI',
    text: 'Great service from start to finish. Competitive pricing and no pressure tactics. Would definitely book again for our annual maintenance.',
    rating: 5,
  },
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

export default function ReviewsSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          label="What Clients Say"
          title="Customer Reviews"
          subtitle="Real feedback from homeowners and property managers who trust PureFlow Duct Care."
          centered
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="bg-[#F3F9FC] rounded-lg p-6 border border-slate-100">
              <Stars count={r.rating} />
              <p className="text-slate-600 text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#168BD2]/15 flex items-center justify-center text-[#168BD2] text-xs font-semibold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[#0B2942] text-xs font-semibold">{r.name}</p>
                  <p className="text-slate-400 text-xs">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
