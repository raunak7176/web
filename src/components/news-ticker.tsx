'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { BreakingNews, JobPosting } from '@/lib/types';
import { Bell } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const getNewsItemLink = (item: Partial<BreakingNews>): string => {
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

const toDate = (date: any): Date => {
  if (!date) return new Date(0);
  if (date.seconds) return new Date(date.seconds * 1000);
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch (e) {
    return new Date(0);
  }
};

export function NewsTicker() {
  const db = useFirestore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const newsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(5));
  }, [db]);

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), limit(5));
  }, [db]);

  const { data: news, isLoading: newsLoading } = useCollection<BreakingNews>(newsQuery);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);

  const displayNews = useMemo(() => {
    if (newsLoading || jobsLoading) return [];
    
    const combined = [];

    if (news) {
      combined.push(...news);
    }

    if (jobs) {
      const formattedJobs = jobs.map(job => ({
        id: job.id,
        title: job.title,
        publicationDate: job.postedDate,
        relatedEntityType: 'jobs' as const,
        relatedEntityId: job.id,
        content: ''
      }));
      combined.push(...formattedJobs);
    }

    if (combined.length === 0) {
       return [
        { id: '1', title: '🔥 Welcome to True Jobs India! Your trusted source for all government job updates.', content: '', publicationDate: new Date().toISOString() }
      ];
    }
    
    return combined.sort((a,b) => toDate(b.publicationDate).getTime() - toDate(a.publicationDate).getTime());

  }, [news, jobs, newsLoading, jobsLoading]);
  
  const isNew = (publicationDate?: any) => {
    if (!isClient || !publicationDate) return false;
    try {
      const postDate = toDate(publicationDate);
      const now = new Date();
      const diffTime = now.getTime() - postDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      return diffDays <= 3;
    } catch (e) {
      return false;
    }
  };

  if (newsLoading || jobsLoading) {
    return (
      <div className="relative flex items-center overflow-hidden bg-urgent h-8 sm:h-10">
        <div className="z-10 flex h-full shrink-0 items-center gap-2 bg-[#b91c1c] px-3 sm:px-4 py-1.5 sm:py-2.5 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
          <Bell className="size-3 sm:size-4 text-white" />
          <span className="hidden text-[10px] sm:text-xs font-bold text-white uppercase tracking-wider xs:inline">
            Breaking
          </span>
        </div>
        <div className="flex-1 px-4 sm:px-8">
          <Skeleton className="h-3 sm:h-4 w-1/2 bg-white/30 rounded" />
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
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-white transition-colors hover:text-yellow-300 hover:underline"
            >
              {isNew(item.publicationDate) && item.id !== '1' && (
                  <span className="text-[9px] sm:text-xs font-extrabold bg-yellow-300 text-red-700 px-1 py-0.5 rounded-md animate-pulse">NEW</span>
              )}
              <span>{item.title}</span>
            </Link>
            <span className="mx-4 sm:mx-6 text-white/60 font-bold">•</span>
          </React.Fragment>
        )
      })}
    </>
  );

  return (
    <div
      className="relative flex items-center overflow-hidden bg-urgent h-8 sm:h-10"
      role="marquee"
      aria-label="Breaking news alerts"
    >
      <div className="z-10 relative flex h-full shrink-0 items-center gap-2 bg-[#b91c1c] px-3 sm:px-4 py-1.5 sm:py-2.5 shadow-[4px_0_12px_rgba(0,0,0,0.2)]">
        <Bell className="size-3 sm:size-4 animate-pulse text-white" />
        <span className="hidden text-[10px] sm:text-xs font-bold text-white uppercase tracking-wider xs:inline">
          Breaking
        </span>
      </div>

      <div className="flex min-w-0 flex-1 overflow-hidden h-full">
        <div className="flex animate-scroll hover:[animation-play-state:paused] whitespace-nowrap h-full items-center">
          <div className="flex items-center px-2 sm:px-4">
             <TickerItems />
          </div>
          <div aria-hidden="true" className="flex items-center px-2 sm:px-4">
             <TickerItems />
          </div>
        </div>
      </div>
    </div>
  );
}
