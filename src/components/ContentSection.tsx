'use client';

import { useEffect, useState } from 'react';
import { Category, PortalItem } from '@/lib/types';
import { getPortalItems } from '@/lib/db';
import { PortalCard } from './PortalCard';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Briefcase, 
  FileCheck, 
  CreditCard, 
  Key, 
  BookOpen, 
  GraduationCap,
  HelpCircle
} from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

interface ContentSectionProps {
  title: string;
  category: Category;
}

const categoryIcons: Record<Category, any> = {
  jobs: Briefcase,
  results: FileCheck,
  admit_cards: CreditCard,
  answer_keys: Key,
  syllabus: BookOpen,
  scholarships: GraduationCap,
};

export function ContentSection({ title, category }: ContentSectionProps) {
  const [items, setItems] = useState<PortalItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Determine icon internally to avoid serialization errors from Server Components
  const Icon = categoryIcons[category] || HelpCircle;

  useEffect(() => {
    getPortalItems(category, 6)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-primary/5 p-2 rounded-xl">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl font-headline font-bold text-primary tracking-tight">{title}</h2>
        </div>
        <Button variant="ghost" size="sm" asChild className="text-accent hover:text-accent hover:bg-accent/5 font-bold">
          <Link href={`/${category.replace('_', '-')}`}>
            See All <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-48 space-y-3">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))
        ) : (
          items.map((item) => (
            <PortalCard key={item.id} item={item} />
          ))
        )}
      </div>
    </div>
  );
}
