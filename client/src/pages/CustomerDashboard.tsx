import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DashboardStats from "@/components/DashboardStats";
import BookingsList from "@/components/BookingsList";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Heart, Clock, CheckCircle2 } from "lucide-react";
import ProviderCard from "@/components/ProviderCard";

const stats = [
  {
    title: 'Active Bookings',
    value: '3',
    change: 50,
    icon: <Calendar className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Completed',
    value: '12',
    change: 20,
    icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Pending Reviews',
    value: '2',
    change: -10,
    icon: <Clock className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Favorite Providers',
    value: '8',
    change: 15,
    icon: <Heart className="w-6 h-6 text-primary" />,
  },
];

const bookings = [
  {
    id: '1',
    providerName: 'Rajesh Kumar',
    service: 'Electrical Installation',
    date: 'Jan 15, 2025',
    time: '2:00 PM - 4:00 PM',
    location: 'Connaught Place, Delhi',
    status: 'confirmed' as const,
    amount: 1500,
  },
  {
    id: '2',
    providerName: 'Priya Sharma',
    service: 'Wedding Planning',
    date: 'Feb 20, 2025',
    time: '10:00 AM - 12:00 PM',
    location: 'Bandra, Mumbai',
    status: 'pending' as const,
    amount: 25000,
  },
  {
    id: '3',
    providerName: 'Amit Patel',
    service: 'Plumbing Repair',
    date: 'Dec 28, 2024',
    time: '11:00 AM - 1:00 PM',
    location: 'Koramangala, Bangalore',
    status: 'completed' as const,
    amount: 800,
  },
];

const favorites = [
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
];

export default function CustomerDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
            <p className="text-muted-foreground">Manage your bookings and favorites</p>
          </div>

          <DashboardStats stats={stats} />

          <div className="mt-8">
            <Tabs defaultValue="bookings" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="bookings" data-testid="tab-bookings">My Bookings</TabsTrigger>
                <TabsTrigger value="favorites" data-testid="tab-favorites">Favorites</TabsTrigger>
              </TabsList>

              <TabsContent value="bookings">
                <Card className="p-6 border-card-border">
                  <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>
                  <BookingsList bookings={bookings} userType="customer" />
                </Card>
              </TabsContent>

              <TabsContent value="favorites">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((provider) => (
                    <ProviderCard key={provider.id} {...provider} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
