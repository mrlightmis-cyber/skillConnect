import { 
  Zap, 
  Wrench, 
  Calendar, 
  FileText, 
  Paintbrush, 
  Hammer,
  Droplet,
  Users,
  Phone,
  DollarSign,
  Sparkles,
  ClipboardList
} from "lucide-react";
import { Card } from "@/components/ui/card";

const categories = [
  { name: 'Electrician', icon: Zap, count: 234 },
  { name: 'Plumber', icon: Wrench, count: 189 },
  { name: 'Event Planner', icon: Calendar, count: 156 },
  { name: 'Form Assistance', icon: FileText, count: 298 },
  { name: 'Painter', icon: Paintbrush, count: 142 },
  { name: 'Carpenter', icon: Hammer, count: 167 },
  { name: 'Tank Cleaner', icon: Droplet, count: 78 },
  { name: 'Decorator', icon: Sparkles, count: 124 },
  { name: 'Customer Care', icon: Phone, count: 203 },
  { name: 'Loan Advisor', icon: DollarSign, count: 91 },
  { name: 'Cyber Café Services', icon: Users, count: 145 },
  { name: 'Excel Help', icon: ClipboardList, count: 112 },
];

export default function ServiceCategories() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Browse Services</h2>
          <p className="text-xl text-muted-foreground">
            Find the perfect professional for your needs
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-transform duration-200 hover:scale-105 border-card-border"
              data-testid={`card-category-${category.name.toLowerCase().replace(' ', '-')}`}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} providers</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
