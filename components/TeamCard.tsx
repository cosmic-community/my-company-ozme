import Link from 'next/link'
import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const jobTitle = getMetafieldValue(member.metadata?.job_title)
  const photo = member.metadata?.photo

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group block text-center"
    >
      <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4 shadow-sm group-hover:shadow-lg transition-shadow">
        {photo ? (
          <img
            src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-gray-300">👤</div>
        )}
      </div>
      <h3 className="text-base font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
        {name}
      </h3>
      {jobTitle && <p className="text-sm text-gray-500">{jobTitle}</p>}
    </Link>
  )
}