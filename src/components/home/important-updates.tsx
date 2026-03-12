'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { List } from 'lucide-react';
import Link from 'next/link';
import { BreakingNews } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const getNewsItemLink = (item: BreakingNews): string => {
  if (item.relatedEntityType && item.relatedEntityId) {
    return `/${item.relatedEntityType}/${item.relatedEntityId}`;
  }
  if (item.url) {
    return item.url;
  }
  return '/notifications'; // A page with all notifications
};

const isExternalLink = (link: string) => {
  return link.startsWith('http');
};


interface ImportantUpdatesProps {
  updates: BreakingNews[] | null;
  isLoading: boolean;
}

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
              <ul className="divide-y divide-gray-100">
                {updates && updates.map((update) => {
                  const link = getNewsItemLink(update);
                  const isExternal = isExternalLink(link);
                  return (
                    <li key={update.id}>
                      <Link
                        href={link}
                        target={isExternal ? '_blank' : '_self'}
                        rel={isExternal ? 'noopener noreferrer' : ''}
                        className="group block p-4 transition-colors hover:bg-gray-50"
                      >
                        <span className="font-medium text-foreground/80 group-hover:text-primary">
                          {update.title}
                        </span>
                      </Link>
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
