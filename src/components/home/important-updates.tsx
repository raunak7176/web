'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  List,
  KeyRound,
  CalendarDays,
  Bell,
  ChevronRight,
  Link as LinkIcon,
} from 'lucide-react';
import Link from 'next/link';
import { BreakingNews } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface ImportantUpdatesProps {
  updates: BreakingNews[] | null;
  isLoading: boolean;
}

const getIcon = (title: string) => {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('key')) return KeyRound;
  if (lowerTitle.includes('date') || lowerTitle.includes('schedule')) return CalendarDays;
  if (lowerTitle.includes('notification') || lowerTitle.includes('released')) return Bell;
  return LinkIcon;
};

export function ImportantUpdates({ updates, isLoading }: ImportantUpdatesProps) {
  if (isLoading) {
    return (
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Important Updates
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Stay informed about answer keys, exam dates, and application
              deadlines.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-3xl">
            <Skeleton className="h-80 w-full rounded-xl" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Important Updates
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Stay informed about answer keys, exam dates, and application
            deadlines.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <List className="h-5 w-5 text-primary" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y">
                {updates && updates.map((update) => {
                  const Icon = getIcon(update.title);
                  return (
                    <li key={update.id}>
                      <a
                        href={update.url || '/notifications'}
                        target={update.url ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between p-4 transition-colors hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-4">
                          <Icon className="h-5 w-5 text-primary" />
                          <span className="font-medium">{update.title}</span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
