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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const categories = [
  {
    name: 'SSC Jobs',
    icon: Building,
    href: '/category/ssc',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    name: 'Railway Jobs',
    icon: Train,
    href: '/category/railway',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
  {
    name: 'Bank Jobs',
    icon: Landmark,
    href: '/category/bank',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    name: 'Defence Jobs',
    icon: Shield,
    href: '/category/defence',
    color: 'text-red-500',
    bgColor: 'bg-red-50',
  },
  {
    name: 'Police Jobs',
    icon: UserRound,
    href: '/category/police',
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-50',
  },
  {
    name: 'State Govt Jobs',
    icon: MapPin,
    href: '/category/state',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
  {
    name: 'Teaching Jobs',
    icon: BookUser,
    href: '/category/teaching',
    color: 'text-pink-500',
    bgColor: 'bg-pink-50',
  },
  {
    name: 'Engineering Jobs',
    icon: Wrench,
    href: '/category/engineering',
    color: 'text-gray-500',
    bgColor: 'bg-gray-50',
  },
];

export function JobCategories() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Browse Job Categories
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Find jobs in your preferred government sector.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <Card className="h-full transition-all duration-300 hover:border-secondary hover:shadow-lg">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div
                    className={cn(
                      'mb-4 flex h-16 w-16 items-center justify-center rounded-full',
                      category.bgColor
                    )}
                  >
                    <category.icon
                      className={cn('h-8 w-8', category.color)}
                    />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
