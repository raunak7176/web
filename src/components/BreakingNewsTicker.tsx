'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { BreakingNews } from '@/lib/types';
import { Bell } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

export function BreakingNewsTicker() {
  const db = useFirestore();
  const newsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), orderBy('publicationDate', 'desc'), limit(10));
  }, [db]);

  const { data: news, isLoading } = useCollection<BreakingNews>(newsQuery);

  if (isLoading) {
    return (
      <div className="bg-red-600 text-white h-10 flex items-center overflow-hidden z-50 sticky top-0">
        <div className="bg-red-700 px-4 h-full flex items-center font-bold text-xs uppercase tracking-wider whitespace-nowrap z-10 shadow-lg border-r border-white/10">
          <Bell className="w-4 h-4 mr-2" />
          Breaking News
        </div>
        <div className="flex-1 px-8">
            <Skeleton className="h-4 w-1/2 bg-white/20" />
        </div>
      </div>
    )
  }

  if (!news || news.length === 0) {
    return null;
  }

  // Duplicate news array for seamless looping animation
  const newsItems = [...news, ...news];

  return (
    <div 
      className="bg-red-600 text-white h-10 flex items-center overflow-hidden z-50 sticky top-0"
      role="marquee"
      aria-live="polite"
    >
      <div className="bg-red-700 px-4 h-full flex items-center font-bold text-xs uppercase tracking-wider whitespace-nowrap z-10 shadow-lg border-r border-white/10">
        <Bell className="w-4 h-4 mr-2" />
        Breaking News
      </div>
      <div className="flex-1 relative overflow-hidden flex items-center h-full">
        <div className="flex whitespace-nowrap animate-ticker hover:[animation-play-state:paused]" style={{ animationDuration: `${news.length * 10}s`}}>
          {newsItems.map((item, index) => (
            <span key={`${item.id}-${index}`} className="mx-8 text-sm font-bold flex items-center">
              🔥 
              {item.url ? (
                <Link href={item.url} target="_blank" className="hover:underline ml-2">{item.title}</Link>
              ) : (
                <span className="ml-2">{item.title}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
