"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Search, User, Car } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Cars", href: "/cars" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#1e1e24] text-white border-b border-gray-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-md">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            CAR <span className="text-primary">DEALER</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              href={link.href} 
              className={`text-sm font-medium transition-colors ${
                pathname === link.href ? "text-primary" : "text-gray-300 hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Call to Action */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">+1 123 456 789</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-300 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link 
              href="/login"
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md text-sm font-medium transition-colors hidden sm:flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
