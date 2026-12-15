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
  } catch {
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

  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), limit(5));
  }, [db]);

  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), limit(5));
  }, [db]);

  const answerKeysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer-keys'), limit(5));
  }, [db]);

  const syllabusQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'syllabus'), limit(5));
  }, [db]);

  const otherExamsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'other_exams'), limit(5));
  }, [db]);

  const { data: news, isLoading: newsLoading } = useCollection<BreakingNews>(newsQuery);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  const { data: results, isLoading: resultsLoading } = useCollection<any>(resultsQuery);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<any>(admitCardsQuery);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<any>(answerKeysQuery);
  const { data: syllabus, isLoading: syllabusLoading } = useCollection<any>(syllabusQuery);
  const { data: otherExams, isLoading: otherExamsLoading } = useCollection<any>(otherExamsQuery);

  const isLoading =
    newsLoading ||
    jobsLoading ||
    resultsLoading ||
    admitCardsLoading ||
    answerKeysLoading ||
    syllabusLoading ||
    otherExamsLoading;

  const displayNews = useMemo(() => {
    if (isLoading) return [];

    const combined: any[] = [];

    if (news) combined.push(...news);

    if (jobs) {
      combined.push(
        ...jobs.map((job) => ({
          id: job.id,
          title: job.title,
          publicationDate: job.createdAt || job.postedDate,
          relatedEntityType: 'jobs',
          relatedEntityId: job.slug || job.id,
        }))
      );
    }

    if (results) {
      combined.push(
        ...results.map((res) => ({
          id: res.id,
          title: res.seo?.metaTitle || res.title || res.examName || `${res.organization} Result`,
          publicationDate: res.createdAt || res.postedDate,
          relatedEntityType: 'results',
          relatedEntityId: res.slug || res.id,
        }))
      );
    }

    if (admitCards) {
      combined.push(
        ...admitCards.map((ac) => ({
          id: ac.id,
          title: ac.seo?.metaTitle || ac.title || ac.examName || `${ac.organization} Admit Card`,
          publicationDate: ac.createdAt || ac.postedDate,
          relatedEntityType: 'admit-cards',
          relatedEntityId: ac.slug || ac.id,
        }))
      );
    }

    if (answerKeys) {
      combined.push(
        ...answerKeys.map((ak) => ({
          id: ak.id,
          title: ak.seo?.metaTitle || ak.title || ak.examName || `${ak.organization} Answer Key`,
          publicationDate: ak.createdAt || ak.postedDate,
          relatedEntityType: 'answer-keys',
          relatedEntityId: ak.slug || ak.id,
        }))
      );
    }

    if (syllabus) {
      combined.push(
        ...syllabus.map((s) => ({
          id: s.id,
          title: `${s.examName || s.title} Syllabus`,
          publicationDate: s.createdAt || s.postedDate,
          relatedEntityType: 'syllabus',
          relatedEntityId: s.slug || s.id,
        }))
      );
    }

    if (otherExams) {
      combined.push(
        ...otherExams.map((oe) => ({
          id: oe.id,
          title: oe.title || oe.examName || `${oe.authority} Update`,
          publicationDate: oe.createdAt || oe.postedDate,
          relatedEntityType: 'other-exams',
          relatedEntityId: oe.slug || oe.id,
        }))
      );
    }

    if (combined.length === 0) {
      return [
        {
          id: '1',
          title: 'Welcome to True Jobs India! Your trusted source for all government job updates.',
          publicationDate: new Date().toISOString(),
        },
      ];
    }

    // Deduplicate by id, sort by latest date, and take top 12
    const uniqueMap = new Map();
    combined.forEach((item) => {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
      }
    });

    return Array.from(uniqueMap.values())
      .sort((a, b) => toDate(b.publicationDate).getTime() - toDate(a.publicationDate).getTime())
      .slice(0, 12);
  }, [news, jobs, results, admitCards, answerKeys, syllabus, otherExams, isLoading]);

  const isNew = (publicationDate?: any) => {
    if (!isClient || !publicationDate) return false;
    try {
      const postDate = toDate(publicationDate);
      const now = new Date();
      const diffTime = now.getTime() - postDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      return diffDays <= 3;
    } catch {
      return false;
    }
  };

  if (isLoading) {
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

  // Slow, comfortable reading speed: ~8s per item, minimum 45s
  const scrollDuration = Math.max(45, displayNews.length * 8);

  const renderTickerItems = (isDuplicate = false) =>
    displayNews.map((item, index) => {
      const link = getNewsItemLink(item);
      const isExternal = isExternalLink(link);
      return (
        <React.Fragment key={`${item.id}-${isDuplicate ? 'dup' : 'orig'}-${index}`}>
          <Link
            href={link}
            tabIndex={isDuplicate ? -1 : undefined}
            target={isExternal ? '_blank' : '_self'}
            rel={isExternal ? 'noopener noreferrer' : ''}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-white transition-colors hover:text-yellow-300"
          >
            {isNew(item.publicationDate) && item.id !== '1' && (
              <span className="text-[9px] sm:text-[10px] font-black bg-yellow-400 text-red-800 px-1.5 py-0.5 rounded shadow-sm badge-shine relative overflow-hidden">
                NEW
              </span>
            )}
            <span className="whitespace-nowrap">{item.title}</span>
          </Link>
          <span className="mx-6 sm:mx-10 text-white/50 font-black">•</span>
        </React.Fragment>
      );
    });

  return (
    <div
      className="relative flex items-center overflow-hidden bg-urgent h-8 sm:h-10 border-b border-white/10"
      role="marquee"
      aria-label="Breaking news alerts"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes news-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes shine-ticker {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }
        .news-ticker-track {
          display: flex;
          width: max-content;
          animation: news-ticker-scroll ${scrollDuration}s linear infinite;
        }
        .news-ticker-track:hover,
        .news-ticker-track:active {
          animation-play-state: paused;
        }
        .badge-shine::after {
          content: "";
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
          animation: shine-ticker 1.5s infinite;
        }
      `,
        }}
      />
      <div className="z-20 relative flex h-full shrink-0 items-center gap-2 bg-[#b91c1c] px-3 sm:px-4 py-1.5 sm:py-2.5 shadow-[10px_0_20px_rgba(0,0,0,0.3)]">
        <Bell className="size-3 sm:size-4 animate-pulse text-white" />
        <span className="hidden text-[10px] sm:text-xs font-black text-white uppercase tracking-widest xs:inline">
          Breaking
        </span>
      </div>

      <div className="flex min-w-0 flex-1 overflow-hidden h-full items-center">
        <div
          className={`${
            isClient ? 'news-ticker-track' : 'flex'
          } whitespace-nowrap h-full items-center pl-4`}
        >
          <div className="flex items-center">{renderTickerItems(false)}</div>
          {isClient && (
            <div aria-hidden="true" className="flex items-center">
              {renderTickerItems(true)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
