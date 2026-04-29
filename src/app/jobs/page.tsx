'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { JobCard } from '@/components/job-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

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
// Helper function to normalize job data for cards
const normalizeJobData = (rawJob: any): JobPosting => {
  const job = { ...rawJob };
  if (rawJob.categories && Array.isArray(rawJob.categories) && !job.category) {
    job.category = rawJob.categories[0] || 'Jobs';
  }
  if (rawJob.minQualification && !job.eligibility?.qualification) {
    if (!job.eligibility) job.eligibility = {};
    job.eligibility.qualification = rawJob.minQualification;
  }
  if (rawJob.totalVacancies && !job.vacancy?.total) {
    if (!job.vacancy) job.vacancy = {};
    job.vacancy.total = parseInt(rawJob.totalVacancies, 10);
  }
  return job;
};

export default function JobsPage() {
  const db = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const filteredJobs = useMemo(() => {
    if (!jobs) return [];

    let currentJobs = [...jobs];

    if (searchTerm) {
        currentJobs = currentJobs.filter(job => 
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.authority.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (selectedCategory !== 'all') {
        currentJobs = currentJobs.filter(job => 
            (job.category === selectedCategory) || 
            ((job as any).categories && (job as any).categories.includes(selectedCategory))
        );
    }

    return currentJobs.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime());

  }, [jobs, searchTerm, selectedCategory]);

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
           <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end" onSubmit={(e) => e.preventDefault()}>
              <Input 
                placeholder="Search Job Title or Authority..." 
                className="h-12 lg:col-span-2"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Select onValueChange={setSelectedCategory} defaultValue="all">
                <SelectTrigger className="h-12 text-muted-foreground"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="SSC">SSC</SelectItem>
                  <SelectItem value="Railway">Railway</SelectItem>
                  <SelectItem value="Banking">Banking</SelectItem>
                  <SelectItem value="Defence">Defence</SelectItem>
                  <SelectItem value="Police">Police</SelectItem>
                  <SelectItem value="State Govt">State Government</SelectItem>
                  <SelectItem value="Teaching">Teaching</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="UPSC">UPSC</SelectItem>
                  <SelectItem value="Medical">Medical</SelectItem>
                  <SelectItem value="Agriculture">Agriculture</SelectItem>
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
        ) : filteredJobs && filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredJobs.map((rawJob) => {
              const job = normalizeJobData(rawJob);
              return (
                <JobCard 
                  key={job.id} 
                  job={{
                    ...job,
                    isNew: isJobNew(job.createdAt),
                  }} 
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
            <p className="text-muted-foreground font-medium">No jobs found matching your criteria. Please adjust your filters or check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
