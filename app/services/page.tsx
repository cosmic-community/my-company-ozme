import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export const metadata = {
  title: 'Services — My Company',
  description: 'Explore the full range of professional services we offer.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Our Services</h1>
        <p className="mt-4 text-gray-600">
          Comprehensive professional services designed to help your business thrive.
        </p>
      </div>

      {services.length === 0 ? (
        <p className="text-center text-gray-500">No services available yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}