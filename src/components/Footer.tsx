import Link from "next/link";
import { Wind, Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Wind className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl">DressWave</span>
            </Link>
            <p className="text-sm text-muted-foreground">The new wave of street fashion.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary">New Arrivals</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Men</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Women</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary">Help</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Returns</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Order Tracker</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DressWave. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
