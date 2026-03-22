'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, Suspense } from 'react';
import { useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/JobCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Search as SearchIcon } from 'lucide-react';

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


function SearchContent() {
  const searchParams = useSearchParams();
  const queryText = searchParams.get('q') || '';
  const db = useFirestore();

  const searchQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'));
  }, [db]);

  const { data: allJobs, isLoading } = useCollection<JobPosting>(searchQuery);
  
  const filteredAndSortedJobs = useMemo(() => {
    if (!allJobs) return [];
    const filtered = allJobs.filter(job => 
      job.title.toLowerCase().includes(queryText.toLowerCase()) ||
      job.authority.toLowerCase().includes(queryText.toLowerCase()) ||
      job.state.toLowerCase().includes(queryText.toLowerCase())
    );
    return [...filtered].sort((a, b) => {
        try {
          return toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime();
        } catch (e) {
          return 0;
        }
      });
  }, [allJobs, queryText]);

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
          <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-lg shadow-orange-200">
            <SearchIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Search Results</h1>
            <p className="text-gray-500 font-medium">Results for: <span className="text-orange-600 font-bold">"{queryText}"</span></p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : filteredAndSortedJobs && filteredAndSortedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredAndSortedJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={{
                  ...job,
                  isNew: isJobNew(job.createdAt)
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-xl font-medium">No matches found for your search.</p>
            <p className="text-gray-400 mt-2">Try different keywords or browse by category.</p>
          </div>
        )}
      </div>
    </div>
  );
}


export default function SearchPage() {
  return (
    <Suspense fallback={
        <div className="py-12 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-lg shadow-orange-200">
                    <SearchIcon className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Search Results</h1>
                    <p className="text-gray-500 font-medium">Loading...</p>
                </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-64 rounded-2xl" />
                ))}
                </div>
            </div>
        </div>
    }>
        <SearchContent />
    </Suspense>
  );
}
