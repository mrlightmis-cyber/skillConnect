import { Search, UserCheck, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Search,
    title: 'Search & Discover',
    description: 'Browse through hundreds of verified service providers in your area',
  },
  {
    icon: UserCheck,
    title: 'Compare & Choose',
    description: 'View profiles, ratings, and pricing to find the perfect match',
  },
  {
    icon: Calendar,
    title: 'Book & Connect',
    description: 'Schedule appointments or contact providers directly',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Get started in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card 
              key={step.title}
              className="p-8 text-center relative border-card-border"
              data-testid={`card-step-${index + 1}`}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                {index + 1}
              </div>
              
              <div className="flex justify-center mb-6 mt-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
