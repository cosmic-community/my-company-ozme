// app/services/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getService, getTestimonials } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import TestimonialCard from '@/components/TestimonialCard'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const summary = getMetafieldValue(service.metadata?.summary)
  const description = getMetafieldValue(service.metadata?.description)
  const icon = getMetafieldValue(service.metadata?.icon)
  const image = service.metadata?.featured_image

  const allTestimonials = await getTestimonials()
  const relatedTestimonials = allTestimonials.filter(
    (t) => t.metadata?.related_service?.id === service.id
  )

  return (
    <article>
      {image && (
        <div className="w-full h-72 sm:h-96 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={1000}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/services" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
          ← Back to Services
        </Link>

        <div className="mt-6 flex items-center gap-3">
          {icon && <span className="text-4xl">{icon}</span>}
          <h1 className="text-4xl font-extrabold text-gray-900">{name}</h1>
        </div>

        {summary && <p className="mt-4 text-lg text-gray-600">{summary}</p>}

        {description && (
          <div
            className="prose prose-lg mt-8 max-w-none"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>

      {relatedTestimonials.length > 0 && (
        <section className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">
              What Clients Say About This Service
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTestimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}