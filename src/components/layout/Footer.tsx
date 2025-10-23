import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-muted">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold">FoodHub</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground sm:gap-6">
            <Link href="/menu" className="transition-colors hover:text-primary">
              Menu
            </Link>
            <Link href="#" className="transition-colors hover:text-primary">
              About Us
            </Link>
            <Link href="/contact" className="transition-colors hover:text-primary">
              Contact
            </Link>
            <Link href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
          </nav>
        </div>
        <div className="mt-6 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} FoodHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
