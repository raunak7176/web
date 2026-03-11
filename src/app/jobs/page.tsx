'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/job-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, Search } from 'lucide-react';
import { useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export default function JobsPage() {
  const db = useFirestore();
  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs].sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
  }, [jobs]);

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
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-primary rounded-2xl text-white shadow-lg shadow-primary/30">
            <Briefcase className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-foreground tracking-tight">Latest Government Jobs</h1>
            <p className="text-muted-foreground font-medium">Find and apply for the most recent vacancies across India</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border mb-12 shadow-sm">
           <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <Input placeholder="Search Job Title..." className="h-12 lg:col-span-2" />
              <Select>
                <SelectTrigger className="h-12 text-muted-foreground"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ssc">SSC</SelectItem>
                  <SelectItem value="railway">Railway</SelectItem>
                  <SelectItem value="banking">Banking</SelectItem>
                </SelectContent>
              </Select>
              <Button type="submit" className="h-12 w-full bg-secondary text-base font-semibold text-secondary-foreground hover:bg-secondary/90">
                <Search className="mr-2 h-5 w-5" />
                Search Jobs
              </Button>
           </form>
        </div>


        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : sortedJobs && sortedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={{
                  ...job,
                  isNew: isJobNew(job.postedDate),
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
            <p className="text-muted-foreground font-medium">No active jobs found at the moment. Please check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
