import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchFilters from "@/components/SearchFilters";
import ProviderCard from "@/components/ProviderCard";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Grid3x3, List } from "lucide-react";

const mockProviders = [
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
  {
    id: '4',
    name: 'Sunita Reddy',
    category: 'Painter',
    rating: 4.6,
    reviews: 78,
    hourlyRate: 450,
    location: 'Hyderabad',
    availability: 'available' as const,
    verified: false,
    tags: ['Interior', 'Exterior'],
  },
  {
    id: '5',
    name: 'Vikram Singh',
    category: 'Carpenter',
    rating: 4.9,
    reviews: 203,
    hourlyRate: 600,
    location: 'Jaipur',
    availability: 'available' as const,
    verified: true,
    tags: ['Furniture', 'Repair'],
  },
  {
    id: '6',
    name: 'Meera Gupta',
    category: 'Form Assistance',
    rating: 4.8,
    reviews: 312,
    hourlyRate: 300,
    location: 'Pune',
    availability: 'available' as const,
    verified: true,
    tags: ['Government Forms', 'Documentation'],
  },
];

export default function Search() {
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Find Service Providers</h1>
              <p className="text-muted-foreground">
                {mockProviders.length} providers found
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-accent' : ''}
                data-testid="button-view-grid"
              >
                <Grid3x3 className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-accent' : ''}
                data-testid="button-view-list"
              >
                <List className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                className="gap-2 lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
                data-testid="button-toggle-filters"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </div>

          <div className="flex gap-8">
            <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-80 flex-shrink-0`}>
              <SearchFilters onClose={() => setShowFilters(false)} />
            </aside>

            <div className="flex-1">
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
                {mockProviders.map((provider) => (
                  <ProviderCard key={provider.id} {...provider} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
