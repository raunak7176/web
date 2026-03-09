
'use client';

import Link from 'next/link';
import { Home, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Jobs', href: '/jobs' },
  { name: 'Results', href: '/results' },
  { name: 'Admit Cards', href: '/admit-cards' },
  { name: 'Syllabus', href: '/syllabus' },
  { name: 'Scholarships', href: '/scholarships' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full bg-white/80 backdrop-blur-md border-b z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-2 group shrink-0">
            <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-100">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="font-headline font-bold text-xl md:text-2xl tracking-tight text-primary">
              True Jobs <span className="text-accent">India</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors px-2 py-1"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/notifications" className="p-2 text-muted-foreground hover:text-primary transition-colors relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-urgent rounded-full border-2 border-white"></span>
            </Link>
            <Button size="lg" className="font-bold bg-primary hover:bg-primary/90 rounded-xl px-6 h-12 shadow-md" asChild>
              <Link href="/notifications">Live Alerts</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 xl:hidden">
             <Link href="/notifications" className="p-2 text-muted-foreground hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
            </Link>
            <button
              aria-label="Toggle Menu"
              className="p-2 rounded-xl bg-gray-50 text-muted-foreground hover:bg-muted"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="xl:hidden bg-white border-b absolute w-full px-4 pt-2 pb-8 space-y-2 shadow-2xl animate-in fade-in slide-in-from-top-4">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center px-4 py-4 text-sm font-bold text-muted-foreground hover:text-primary hover:bg-muted rounded-xl bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 grid grid-cols-1 gap-2">
             <Link
                href="/notifications"
                className="flex items-center px-4 py-4 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl bg-red-50/30"
                onClick={() => setIsMenuOpen(false)}
              >
                Live Notifications
              </Link>
              <Link
                href="/contact"
                className="flex items-center px-4 py-4 text-sm font-bold text-muted-foreground hover:bg-muted rounded-xl bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Support
              </Link>
          </div>
        </div>
      )}
    </header>
  );
}
