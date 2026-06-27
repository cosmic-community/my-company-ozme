import { getTeamMembers } from '@/lib/cosmic'
import TeamCard from '@/components/TeamCard'

export const metadata = {
  title: 'Our Team — My Company',
  description: 'Meet the talented team behind My Company.',
}

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Meet the Team</h1>
        <p className="mt-4 text-gray-600">
          The talented people who make great work happen.
        </p>
      </div>

      {team.length === 0 ? (
        <p className="text-center text-gray-500">No team members available yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  )
}