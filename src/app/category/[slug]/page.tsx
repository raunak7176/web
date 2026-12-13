'use client';

import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit } from 'firebase/firestore';
import { isPubliclyPublished } from '@/lib/db';
import { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/job-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Filter } from 'lucide-react';

// Helper function to convert Firestore Timestamps or strings to Date objects
const toDate = (date: any): Date => {
  if (!date) return new Date(0); // Return epoch for null/undefined dates
  if (date.seconds) return new Date(date.seconds * 1000); // Firestore Timestamp
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch (e) {
    return new Date(0);
  }
};

export default function CategoryFilterPage() {
  const params = useParams();
  const slug = params.slug as string;
  const db = useFirestore();

  const catQuery = useMemoFirebase(() => {
    if (!db || !slug) return null;
    // Map URL slug back to entity categories if needed
    const categoryMap: Record<string, string> = {
      'ssc': 'SSC',
      'railway': 'Railway',
      'banking': 'Banking',
      'defence': 'Defence',
      'police': 'Police',
      'state-govt': 'State Govt',
      'teaching': 'Teaching',
      'engineering': 'Engineering',
      'upsc': 'UPSC',
      'medical': 'Medical',
      'agriculture': 'Agriculture',
    };
    const targetCat = categoryMap[slug] || slug.charAt(0).toUpperCase() + slug.slice(1);
    
    return query(
      collection(db, 'jobs'), 
      where('category', '==', targetCat),
      limit(100)
    );
  }, [db, slug]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(catQuery);

  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return jobs
      .filter((job) => isPubliclyPublished(job.status))
      .sort((a, b) => {
      try {
        return toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime();
      } catch (e) {
        return 0;
      }
    });
  }, [jobs]);

  const isJobNew = (createdAt: any) => {
    try {
      const postDate = toDate(createdAt);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - postDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    } catch (e) {
      return false;
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-primary rounded-2xl text-white shadow-lg">
            <Filter className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight capitalize">
              {slug.replace(/-/g, ' ')} Jobs
            </h1>
            <p className="text-gray-500 font-medium">Filtered results for your selected category</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : sortedJobs && sortedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={{
                  ...job,
                  isNew: isJobNew(job.createdAt),
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-xl font-medium">No jobs found in this category.</p>
            <p className="text-gray-400 mt-2">Try browsing other categories or search for specific keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
}
