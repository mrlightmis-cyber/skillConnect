import { Users, Briefcase, MapPin, Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  { label: 'Service Providers', value: '2,500+', icon: Users },
  { label: 'Services Completed', value: '15,000+', icon: Briefcase },
  { label: 'Cities Covered', value: '50+', icon: MapPin },
  { label: 'Average Rating', value: '4.8', icon: Star },
];

export default function Stats() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card 
              key={stat.label} 
              className="p-8 text-center border-card-border bg-card/50 backdrop-blur"
              data-testid={`card-stat-${stat.label.toLowerCase().replace(' ', '-')}`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-3xl font-bold mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
