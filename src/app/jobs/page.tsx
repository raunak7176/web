
'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/JobCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase } from 'lucide-react';

export default function JobsPage() {
  const db = useFirestore();
  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'job_postings'), orderBy('postedDate', 'desc'));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const isJobNew = (postedDate: string) => {
    try {
      const postDate = new Date(postedDate);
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
          <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
            <Briefcase className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Latest Government Jobs</h1>
            <p className="text-gray-500 font-medium">Find and apply for the most recent vacancies across India</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : jobs && jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {jobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={{
                  id: job.id,
                  title: job.title,
                  organization: job.organization,
                  lastDate: job.applicationEndDate,
                  isNew: isJobNew(job.postedDate),
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No active jobs found at the moment. Please check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
