import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DashboardStats from "@/components/DashboardStats";
import BookingsList from "@/components/BookingsList";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, DollarSign, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: 'Total Bookings',
    value: '24',
    change: 12,
    icon: <Calendar className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Total Earnings',
    value: '₹45,600',
    change: 8,
    icon: <DollarSign className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Average Rating',
    value: '4.8',
    change: 5,
    icon: <Star className="w-6 h-6 text-primary" />,
  },
  {
    title: 'Profile Views',
    value: '156',
    change: 18,
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
  },
];

const bookings = [
  {
    id: '1',
    providerName: 'Amit Sharma',
    service: 'Electrical Installation',
    date: 'Jan 15, 2025',
    time: '2:00 PM - 4:00 PM',
    location: 'Connaught Place, Delhi',
    status: 'pending' as const,
    amount: 1500,
  },
  {
    id: '2',
    providerName: 'Neha Gupta',
    service: 'Electrical Repair',
    date: 'Jan 16, 2025',
    time: '10:00 AM - 12:00 PM',
    location: 'Karol Bagh, Delhi',
    status: 'confirmed' as const,
    amount: 800,
  },
  {
    id: '3',
    providerName: 'Ravi Kumar',
    service: 'Wiring & Rewiring',
    date: 'Dec 28, 2024',
    time: '11:00 AM - 1:00 PM',
    location: 'Lajpat Nagar, Delhi',
    status: 'completed' as const,
    amount: 2400,
  },
];

export default function ProviderDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Provider Dashboard</h1>
              <p className="text-muted-foreground">Manage your services and bookings</p>
            </div>
            <Button data-testid="button-edit-profile">Edit Profile</Button>
          </div>

          <DashboardStats stats={stats} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Tabs defaultValue="pending" className="w-full">
                <TabsList className="mb-6">
                  <TabsTrigger value="pending" data-testid="tab-pending">Pending</TabsTrigger>
                  <TabsTrigger value="confirmed" data-testid="tab-confirmed">Confirmed</TabsTrigger>
                  <TabsTrigger value="completed" data-testid="tab-completed">Completed</TabsTrigger>
                </TabsList>

                <TabsContent value="pending">
                  <BookingsList 
                    bookings={bookings.filter(b => b.status === 'pending')} 
                    userType="provider" 
                  />
                </TabsContent>

                <TabsContent value="confirmed">
                  <BookingsList 
                    bookings={bookings.filter(b => b.status === 'confirmed')} 
                    userType="provider" 
                  />
                </TabsContent>

                <TabsContent value="completed">
                  <BookingsList 
                    bookings={bookings.filter(b => b.status === 'completed')} 
                    userType="provider" 
                  />
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="p-6 border-card-border">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" data-testid="button-update-availability">
                    <Calendar className="w-4 h-4 mr-2" />
                    Update Availability
                  </Button>
                  <Button className="w-full justify-start" variant="outline" data-testid="button-manage-services">
                    <Star className="w-4 h-4 mr-2" />
                    Manage Services
                  </Button>
                  <Button className="w-full justify-start" variant="outline" data-testid="button-view-earnings">
                    <DollarSign className="w-4 h-4 mr-2" />
                    View Earnings
                  </Button>
                </div>
              </Card>

              <Card className="p-6 border-card-border">
                <h3 className="text-lg font-semibold mb-4">This Month</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Bookings</span>
                    <span className="text-2xl font-bold">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Revenue</span>
                    <span className="text-2xl font-bold text-primary">₹12,400</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Avg. Rating</span>
                    <span className="text-2xl font-bold">4.8</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
