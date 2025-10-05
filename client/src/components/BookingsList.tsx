import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Phone } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Booking {
  id: string;
  providerName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  providerImage?: string;
}

interface BookingsListProps {
  bookings: Booking[];
  userType?: 'customer' | 'provider';
}

export default function BookingsList({ bookings, userType = 'customer' }: BookingsListProps) {
  const getStatusConfig = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return { text: 'Confirmed', color: 'bg-green-500/20 text-green-400' };
      case 'pending':
        return { text: 'Pending', color: 'bg-yellow-500/20 text-yellow-400' };
      case 'completed':
        return { text: 'Completed', color: 'bg-blue-500/20 text-blue-400' };
      case 'cancelled':
        return { text: 'Cancelled', color: 'bg-red-500/20 text-red-400' };
    }
  };

  return (
    <div className="space-y-4">
      {bookings.map((booking) => {
        const statusConfig = getStatusConfig(booking.status);
        
        return (
          <Card key={booking.id} className="p-6 border-card-border" data-testid={`card-booking-${booking.id}`}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={booking.providerImage} alt={booking.providerName} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {booking.providerName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{booking.providerName}</h3>
                    <p className="text-sm text-muted-foreground">{booking.service}</p>
                  </div>
                  <Badge className={statusConfig.color}>
                    {statusConfig.text}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{booking.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{booking.location}</span>
                  </div>
                  <div className="font-semibold text-primary">
                    ₹{booking.amount.toLocaleString()}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {booking.status === 'pending' && userType === 'provider' && (
                    <>
                      <Button size="sm" data-testid="button-accept-booking">
                        Accept
                      </Button>
                      <Button variant="outline" size="sm" data-testid="button-decline-booking">
                        Decline
                      </Button>
                    </>
                  )}
                  {booking.status === 'confirmed' && (
                    <>
                      <Button variant="outline" size="sm" data-testid="button-contact">
                        <Phone className="w-4 h-4 mr-1" />
                        Contact
                      </Button>
                      <Button variant="outline" size="sm" data-testid="button-reschedule">
                        Reschedule
                      </Button>
                    </>
                  )}
                  {booking.status === 'completed' && userType === 'customer' && (
                    <Button variant="outline" size="sm" data-testid="button-review">
                      Write Review
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
