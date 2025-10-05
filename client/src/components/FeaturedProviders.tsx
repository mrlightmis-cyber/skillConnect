import ProviderCard from "./ProviderCard";

const providers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    category: 'Electrician',
    rating: 4.8,
    reviews: 124,
    hourlyRate: 500,
    location: 'Delhi',
    availability: 'available' as const,
    verified: true,
    tags: ['Residential', 'Commercial'],
  },
  {
    id: '2',
    name: 'Priya Sharma',
    category: 'Event Planner',
    rating: 4.9,
    reviews: 89,
    hourlyRate: 1200,
    location: 'Mumbai',
    availability: 'available' as const,
    verified: true,
    tags: ['Weddings', 'Corporate'],
  },
  {
    id: '3',
    name: 'Amit Patel',
    category: 'Plumber',
    rating: 4.7,
    reviews: 156,
    hourlyRate: 400,
    location: 'Bangalore',
    availability: 'busy' as const,
    verified: true,
    tags: ['Emergency', '24/7'],
  },
];

export default function FeaturedProviders() {
  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Providers</h2>
          <p className="text-xl text-muted-foreground">
            Top-rated professionals ready to help
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <ProviderCard key={provider.id} {...provider} />
          ))}
        </div>
      </div>
    </section>
  );
}
