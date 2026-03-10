'use client';

import type { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/JobCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface LatestJobsProps {
  jobs: JobPosting[];
  isLoading: boolean;
  isJobNew: (postedDate: string) => boolean;
}

export function LatestJobs({ jobs, isLoading, isJobNew }: LatestJobsProps) {
  const LoadingState = () => (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-[240px] rounded-2xl" />
      ))}
    </div>
  );

  const EmptyState = () => (
    <div className="text-center py-12 bg-gray-100 rounded-2xl">
      <p className="text-gray-500">No recent jobs found. Please check back later!</p>
    </div>
  )

  return (
    <section
      id="latest-jobs"
      className="bg-white py-14 md:py-20"
      aria-labelledby="latest-jobs-heading"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="latest-jobs-heading"
              className="text-3xl font-extrabold text-foreground sm:text-4xl"
            >
              नवीनतम सरकारी नौकरियां
            </h2>
            <p className="mt-2 text-base text-muted-foreground md:text-lg">
              Latest Government Jobs
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80 md:flex">
             <Link href="/jobs">
                View All Jobs
                <ArrowRight className="size-4" />
              </Link>
          </Button>
        </div>

        <div className="mt-10">
          {isLoading ? <LoadingState /> 
            : !jobs || jobs.length === 0 ? <EmptyState /> 
            : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {jobs.slice(0,4).map((job) => (
                <JobCard 
                  key={job.id} 
                  job={{
                    ...job,
                    isNew: isJobNew(job.postedDate),
                  }} 
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 text-center md:hidden">
           <Button asChild variant="outline" className="font-semibold">
              <Link href="/jobs">
                View All Jobs
                <ArrowRight className="size-4 ml-2" />
              </Link>
            </Button>
        </div>
      </div>
    </section>
  )
}
