'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { JobPosting } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { JobCard } from '../job-card';

interface LatestJobsProps {
  jobs: JobPosting[] | null;
  isLoading: boolean;
  isJobNew: (date: string) => boolean;
}

export function LatestJobs({ jobs, isLoading, isJobNew }: LatestJobsProps) {
  return (
    <section id="latest-jobs" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Government Jobs
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Explore the most recent job openings from various government departments.
          </p>
        </div>
        
        <div className="mt-12">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)}
            </div>
          ) : !jobs || jobs.length === 0 ? (
            <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">
              No recent jobs available. Please check back later.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobCard 
                    key={job.id} 
                    job={{
                    ...job,
                    isNew: isJobNew(job.postedDate),
                    }} 
                    compact={true}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/jobs">
              View All Jobs <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
