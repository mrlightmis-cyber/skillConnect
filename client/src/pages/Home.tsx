import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCategories from "@/components/ServiceCategories";
import FeaturedProviders from "@/components/FeaturedProviders";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { UserPlus, Briefcase } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServiceCategories />
        <FeaturedProviders />
        <HowItWorks />
        <Stats />
        
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Join SkillConnect Today</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Whether you're looking for services or offering your skills, we've got you covered
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gap-2" data-testid="button-register-customer">
                <UserPlus className="w-5 h-5" />
                Register as Customer
              </Button>
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-register-provider">
                <Briefcase className="w-5 h-5" />
                Become a Provider
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
