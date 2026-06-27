// app/case-studies/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCaseStudy } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Service, TeamMember } from '@/types'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)
  const content = getMetafieldValue(caseStudy.metadata?.content)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const relatedServices = caseStudy.metadata?.related_services || []
  const teamMembers = caseStudy.metadata?.team_members || []

  return (
    <article>
      {image && (
        <div className="w-full h-72 sm:h-96 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={1000}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/case-studies" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
          ← Back to Case Studies
        </Link>

        {clientName && (
          <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
            {clientName}
          </span>
        )}

        <h1 className="mt-4 text-4xl font-extrabold text-gray-900">{title}</h1>
        {summary && <p className="mt-4 text-lg text-gray-600">{summary}</p>}

        {content && (
          <div
            className="prose prose-lg mt-8 max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {results && (
          <div className="mt-10 bg-brand-50 border border-brand-100 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-brand-900 flex items-center gap-2">
              <span>📈</span> Results
            </h2>
            <div
              className="prose prose-brand mt-3 max-w-none"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          </div>
        )}

        {relatedServices.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Services Provided</h2>
            <div className="flex flex-wrap gap-2">
              {relatedServices.map((service: Service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-colors"
                >
                  {getMetafieldValue(service.metadata?.icon)}
                  {getMetafieldValue(service.metadata?.name) || service.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        {teamMembers.length > 0 && (
          <div className="mt-10">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Team Behind This Project</h2>
            <div className="flex flex-wrap gap-6">
              {teamMembers.map((member: TeamMember) => {
                const photo = member.metadata?.photo
                return (
                  <Link key={member.id} href={`/team/${member.slug}`} className="flex items-center gap-3 group">
                    {photo ? (
                      <img
                        src={`${photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                        alt={getMetafieldValue(member.metadata?.name) || member.title}
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">👤</div>
                    )}
                    <div>
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-brand-600">
                        {getMetafieldValue(member.metadata?.name) || member.title}
                      </div>
                      <div className="text-xs text-gray-500">
                        {getMetafieldValue(member.metadata?.job_title)}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}