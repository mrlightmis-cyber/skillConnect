import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">S</span>
              </div>
              <span className="font-bold text-xl">SkillConnect</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting you with trusted service providers across India
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Customers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/search" className="hover:text-foreground">Find Services</Link></li>
              <li><Link href="/how-it-works" className="hover:text-foreground">How It Works</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground">My Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Providers</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/register-provider" className="hover:text-foreground">Join as Provider</Link></li>
              <li><Link href="/provider-dashboard" className="hover:text-foreground">Provider Dashboard</Link></li>
              <li><Link href="/resources" className="hover:text-foreground">Resources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 SkillConnect. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="sm" data-testid="link-facebook">Facebook</Button>
            <Button variant="ghost" size="sm" data-testid="link-twitter">Twitter</Button>
            <Button variant="ghost" size="sm" data-testid="link-instagram">Instagram</Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
