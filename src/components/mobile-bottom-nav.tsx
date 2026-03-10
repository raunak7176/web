'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, Award, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/jobs', icon: Briefcase, label: 'Jobs' },
  { href: '/results', icon: Award, label: 'Results' },
  { href: '/scholarships', icon: GraduationCap, label: 'Scholarships' },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-50 w-full border-t bg-white/95 backdrop-blur-sm lg:hidden">
      <div className="mx-auto grid h-16 grid-cols-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group inline-flex flex-col items-center justify-center p-2 text-center text-gray-500 hover:bg-gray-50',
                isActive && 'text-secondary bg-green-50'
              )}
            >
              <item.icon
                className={cn(
                  'mb-1 size-5',
                  isActive ? 'text-secondary' : 'text-gray-600'
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-bold',
                  isActive ? 'text-secondary' : 'text-gray-600'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
