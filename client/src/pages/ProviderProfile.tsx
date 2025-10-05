import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Star, 
  MapPin, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  Calendar
} from "lucide-react";

export default function ProviderProfile() {
  const provider = {
    name: 'Rajesh Kumar',
    category: 'Electrician',
    bio: 'Professional electrician with over 10 years of experience in residential and commercial electrical work. Specialized in installations, repairs, and maintenance.',
    experience: '10+ years',
    rating: 4.8,
    reviews: 124,
    hourlyRate: 500,
    location: 'Connaught Place, Delhi',
    verified: true,
    services: [
      { name: 'Electrical Installation', price: 1500, type: 'Fixed' },
      { name: 'Wiring & Rewiring', price: 600, type: 'Per hour' },
      { name: 'Appliance Repair', price: 800, type: 'Fixed' },
      { name: 'Emergency Services', price: 1000, type: 'Fixed' },
    ],
  };

  const reviews = [
    {
      id: '1',
      name: 'Amit Sharma',
      rating: 5,
      comment: 'Excellent service! Very professional and completed the work on time.',
      date: 'Dec 20, 2024',
    },
    {
      id: '2',
      name: 'Priya Kapoor',
      rating: 4,
      comment: 'Good work, but took a bit longer than expected. Overall satisfied.',
      date: 'Dec 15, 2024',
    },
    {
      id: '3',
      name: 'Rahul Verma',
      rating: 5,
      comment: 'Highly recommended! Fixed my electrical issues quickly and efficiently.',
      date: 'Dec 10, 2024',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 mb-8 border-card-border">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex flex-col items-center md:items-start">
                <Avatar className="w-32 h-32 mb-4">
                  <AvatarImage src="" alt={provider.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-3xl">
                    {provider.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {provider.verified && (
                  <Badge className="bg-primary/20 text-primary mb-4">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
                <p className="text-xl text-muted-foreground mb-4">{provider.category}</p>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{provider.rating}</span>
                    <span className="text-muted-foreground">({provider.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>{provider.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Briefcase className="w-5 h-5" />
                    <span>{provider.experience} experience</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">{provider.bio}</p>

                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="gap-2" data-testid="button-book-now">
                    <Calendar className="w-5 h-5" />
                    Book Now
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2" data-testid="button-call">
                    <Phone className="w-5 h-5" />
                    Call
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2" data-testid="button-message">
                    <MessageCircle className="w-5 h-5" />
                    Message
                  </Button>
                </div>
              </div>

              <div className="md:w-64">
                <Card className="p-6 bg-accent/50 border-accent-border">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                    <p className="text-4xl font-bold text-primary mb-1">₹{provider.hourlyRate}</p>
                    <p className="text-sm text-muted-foreground">per hour</p>
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-green-400">
                    <Clock className="w-4 h-4" />
                    <span>Available Now</span>
                  </div>
                </Card>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-6 mb-8 border-card-border">
                <h2 className="text-2xl font-bold mb-6">Services Offered</h2>
                <div className="space-y-4">
                  {provider.services.map((service, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover-elevate"
                    >
                      <div>
                        <h3 className="font-semibold">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">{service.type}</p>
                      </div>
                      <p className="text-xl font-bold text-primary">₹{service.price}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 border-card-border">
                <h2 className="text-2xl font-bold mb-6">Reviews ({reviews.length})</h2>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="pb-6 border-b border-border last:border-0 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{review.name}</h4>
                          <div className="flex items-center gap-1 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-muted'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div>
              <Card className="p-6 border-card-border sticky top-24">
                <h3 className="text-xl font-bold mb-4">Availability</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>9 AM - 6 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>10 AM - 4 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
                <Button className="w-full mt-6" data-testid="button-check-availability">
                  Check Availability
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
