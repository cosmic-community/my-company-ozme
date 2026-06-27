import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const clientName = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const roleCompany = getMetafieldValue(testimonial.metadata?.role_company)
  const photo = testimonial.metadata?.photo

  return (
    <figure className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col h-full">
      <svg className="w-10 h-10 text-brand-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.57-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
      </svg>
      <blockquote className="text-gray-700 leading-relaxed flex-grow">
        {quote && `"${quote}"`}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={clientName}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl text-gray-400">👤</div>
        )}
        <div>
          <div className="text-sm font-bold text-gray-900">{clientName}</div>
          {roleCompany && <div className="text-xs text-gray-500">{roleCompany}</div>}
        </div>
      </figcaption>
    </figure>
  )
}