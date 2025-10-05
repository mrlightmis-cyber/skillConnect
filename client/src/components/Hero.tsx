import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, hsl(265 70% 65% / 0.15) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, hsl(280 60% 55% / 0.15) 0%, transparent 50%)`
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
          Find Trusted Service Providers
          <br />
          <span className="text-primary">Near You</span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Connect with verified professionals for all your needs — from electricians to event planners
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 p-2 bg-card/80 backdrop-blur-md rounded-2xl border border-card-border shadow-lg">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="What service do you need?"
                className="pl-12 bg-transparent border-0 text-lg h-14"
                data-testid="input-hero-search"
              />
            </div>
            
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="City or location"
                className="pl-12 bg-transparent border-0 text-lg h-14"
                data-testid="input-hero-location"
              />
            </div>

            <Button 
              size="lg" 
              className="sm:w-auto h-14 text-lg px-8"
              data-testid="button-hero-search"
            >
              Search
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            <span className="text-sm text-muted-foreground">Popular:</span>
            {['Electrician', 'Plumber', 'Event Planner', 'Form Assistance'].map((service) => (
              <Button
                key={service}
                variant="secondary"
                size="sm"
                className="rounded-full"
                data-testid={`button-popular-${service.toLowerCase().replace(' ', '-')}`}
              >
                {service}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
