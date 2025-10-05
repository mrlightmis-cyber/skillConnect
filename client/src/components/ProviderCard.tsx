import { Star, MapPin, Clock, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProviderCardProps {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  location: string;
  availability: 'available' | 'busy' | 'unavailable';
  verified: boolean;
  image?: string;
  tags?: string[];
}

export default function ProviderCard({
  name,
  category,
  rating,
  reviews,
  hourlyRate,
  location,
  availability,
  verified,
  image,
  tags = [],
}: ProviderCardProps) {
  const getAvailabilityConfig = () => {
    switch (availability) {
      case 'available':
        return { text: 'Available Now', color: 'bg-green-500/20 text-green-400' };
      case 'busy':
        return { text: 'Busy', color: 'bg-yellow-500/20 text-yellow-400' };
      default:
        return { text: 'Unavailable', color: 'bg-muted text-muted-foreground' };
    }
  };

  const availabilityConfig = getAvailabilityConfig();

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-200 border-card-border" data-testid={`card-provider-${name.toLowerCase().replace(' ', '-')}`}>
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={image} alt={name} />
            <AvatarFallback className="bg-primary/10 text-primary text-lg">
              {name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{name}</h3>
                {verified && (
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" data-testid="icon-verified" />
                )}
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-2">{category}</p>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="font-medium">{rating.toFixed(1)}</span>
                <span className="text-muted-foreground">({reviews})</span>
              </div>

              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge className={availabilityConfig.color} data-testid="badge-availability">
            <Clock className="w-3 h-3 mr-1" />
            {availabilityConfig.text}
          </Badge>
          {tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border gap-2">
          <div>
            <p className="text-2xl font-bold text-primary">₹{hourlyRate}</p>
            <p className="text-xs text-muted-foreground">per hour</p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              data-testid="button-call"
            >
              <Phone className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              data-testid="button-message"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
            <Button data-testid="button-book">
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
