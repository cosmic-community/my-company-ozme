// app/team/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTeamMember } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const member = await getTeamMember(slug)

  if (!member) {
    notFound()
  }

  const name = getMetafieldValue(member.metadata?.name) || member.title
  const jobTitle = getMetafieldValue(member.metadata?.job_title)
  const bio = getMetafieldValue(member.metadata?.bio)
  const email = getMetafieldValue(member.metadata?.email)
  const photo = member.metadata?.photo

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/team" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
        ← Back to Team
      </Link>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-md">
            {photo ? (
              <img
                src={`${photo.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={name}
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl text-gray-300">👤</div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <h1 className="text-3xl font-extrabold text-gray-900">{name}</h1>
          {jobTitle && <p className="mt-1 text-lg text-brand-600 font-semibold">{jobTitle}</p>}
          {email && (
            <a href={`mailto:${email}`} className="mt-2 inline-block text-sm text-gray-500 hover:text-brand-600">
              {email}
            </a>
          )}
          {bio && (
            <div
              className="prose prose-lg mt-6 max-w-none"
              dangerouslySetInnerHTML={{ __html: bio }}
            />
          )}
        </div>
      </div>
    </div>
  )
}