'use client';

import {
  Building,
  Train,
  Landmark,
  Shield,
  UserRound,
  MapPin,
  BookUser,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const categories = [
  {
    name: 'SSC',
    icon: Building,
    href: '/category/ssc',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    name: 'Railway',
    icon: Train,
    href: '/category/railway',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    name: 'Banking',
    icon: Landmark,
    href: '/category/banking',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    name: 'Defence',
    icon: Shield,
    href: '/category/defence',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  {
    name: 'Police',
    icon: UserRound,
    href: '/category/police',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
  },
  {
    name: 'State Govt',
    icon: MapPin,
    href: '/category/state-govt',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
  },
  {
    name: 'Teaching',
    icon: BookUser,
    href: '/category/teaching',
    color: 'text-pink-600',
    bgColor: 'bg-pink-100',
  },
  {
    name: 'Engineering',
    icon: Wrench,
    href: '/category/engineering',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
  },
];

export function JobCategories() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Browse by Category
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Find jobs in your preferred government sector.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={category.href} 
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border bg-white p-4 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-primary"
            >
              <div
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full',
                  category.bgColor
                )}
              >
                <category.icon className={cn('h-6 w-6', category.color)} />
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
