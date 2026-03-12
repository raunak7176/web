'use client';

import React from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { useMemo } from 'react';
import { BreakingNews } from '@/lib/types';
import { Bell } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const getNewsItemLink = (item: BreakingNews): string => {
  if (item.relatedEntityType && item.relatedEntityId) {
    return `/${item.relatedEntityType}/${item.relatedEntityId}`;
  }
  if (item.url) {
    return item.url;
  }
  return '/breaking-news';
};

const isExternalLink = (link: string) => {
  return link.startsWith('http');
};


export function NewsTicker() {
  const db = useFirestore();
  const newsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(10));
  }, [db]);

  const { data: news, isLoading } = useCollection<BreakingNews>(newsQuery);

  const sortedNews = useMemo(() => {
    if (!news) return [];
    return [...news].sort((a,b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  }, [news]);
  
  const displayNews = sortedNews && sortedNews.length > 0 ? sortedNews : [
    { id: '1', title: '🔥 Welcome to True Jobs India! Your trusted source for all government job updates.', content: '', publicationDate: new Date().toISOString() }
  ];

  const isNew = (publicationDate: string) => {
    if (!publicationDate) return false;
    try {
      const postDate = new Date(publicationDate);
      const now = new Date();
      const diffTime = now.getTime() - postDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      return diffDays <= 3;
    } catch (e) {
      return false;
    }
  };

  if (isLoading) {
    return (
      <div className="relative flex items-center overflow-hidden bg-urgent h-10">
        <div className="z-10 flex h-full shrink-0 items-center gap-2 bg-[#b91c1c] px-4 py-2.5 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
          <Bell className="size-4 text-white" />
          <span className="hidden text-xs font-bold text-white uppercase tracking-wider sm:inline">
            Breaking
          </span>
        </div>
        <div className="flex-1 px-8">
          <Skeleton className="h-4 w-1/2 bg-white/30 rounded" />
        </div>
      </div>
    );
  }

  const TickerItems = () => (
    <>
      {displayNews.map((item, index) => {
        const link = getNewsItemLink(item);
        const isExternal = isExternalLink(link);
        return (
          <React.Fragment key={`${item.id}-${index}`}>
            <Link 
              href={link} 
              target={isExternal ? '_blank' : '_self'}
              rel={isExternal ? 'noopener noreferrer' : ''}
              className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-yellow-300 hover:underline"
            >
              {isNew(item.publicationDate) && item.id !== '1' && (
                  <span className="text-xs font-bold bg-yellow-300 text-red-700 px-1.5 py-0.5 rounded-md animate-pulse">NEW</span>
              )}
              <span>{item.title}</span>
            </Link>
            <span className="mx-6 text-white/60 font-bold">•</span>
          </React.Fragment>
        )
      })}
    </>
  );

  return (
    <div
      className="relative flex items-center overflow-hidden bg-urgent"
      role="marquee"
      aria-label="Breaking news alerts"
    >
      <div className="z-10 relative flex shrink-0 items-center gap-2 bg-[#b91c1c] px-4 py-2.5 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
        <Bell className="size-4 animate-pulse text-white" />
        <span className="hidden text-xs font-bold text-white uppercase tracking-wider sm:inline">
          Breaking
        </span>
      </div>

      <div className="flex min-w-0 flex-1 overflow-hidden">
        <div className="flex animate-scroll hover:[animation-play-state:paused] whitespace-nowrap py-2.5">
          <div className="flex items-center px-4">
             <TickerItems />
          </div>
          <div aria-hidden="true" className="flex items-center px-4">
             <TickerItems />
          </div>
        </div>
      </div>
    </div>
  );
}
