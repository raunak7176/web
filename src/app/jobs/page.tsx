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
    return query(collection(db, 'jobs'));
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
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* HERO SECTION */}
      <div className="bg-primary pt-16 pb-32 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                Live Updates
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold tracking-tight mb-4 leading-tight">
                Latest Government <span className="text-accent italic">Jobs</span> 2026
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 font-medium max-w-xl">
                Explore thousands of active vacancies across Indian government departments. Verified, updated, and ready for you.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-center gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-xs text-primary-foreground/60 uppercase font-bold tracking-wider">New Jobs</p>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">50+</p>
                  <p className="text-xs text-primary-foreground/60 uppercase font-bold tracking-wider">Depts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        {/* MODERN FORMAL SEARCH SECTION */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-1 md:p-1.5 bg-slate-50/50">
            <form className="flex flex-col lg:flex-row items-stretch gap-2" onSubmit={(e) => e.preventDefault()}>
               <div className="relative flex-1 group">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 size-5 transition-colors group-focus-within:text-primary" />
                 <Input 
                   placeholder="Search by Job Title, Authority, or Keywords..." 
                   className="h-14 pl-12 rounded-xl bg-white border-transparent focus:border-primary/20 focus:ring-4 focus:ring-primary/5 text-base font-medium placeholder:text-slate-400 transition-all"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
               </div>
               
               <div className="flex flex-col sm:flex-row gap-2 lg:w-2/5">
                 <Select onValueChange={setSelectedCategory} defaultValue="all">
                   <SelectTrigger className="h-14 px-5 rounded-xl bg-white border-transparent focus:border-primary/20 focus:ring-4 focus:ring-primary/5 text-slate-700 font-semibold transition-all">
                     <SelectValue placeholder="All Categories" />
                   </SelectTrigger>
                   <SelectContent className="rounded-xl border-slate-200 shadow-xl">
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

                 <Button type="submit" className="h-14 px-8 rounded-xl bg-slate-900 text-white font-bold text-base hover:bg-black transition-all hover:shadow-lg active:scale-[0.98]">
                   Find Jobs
                 </Button>
               </div>
            </form>
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="flex items-center justify-between mt-12 mb-8">
           <div>
              <h2 className="text-2xl font-bold text-foreground">Available Vacancies</h2>
              <p className="text-muted-foreground text-sm font-medium">
                Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'position' : 'positions'} matching your search
              </p>
           </div>
           <div className="hidden sm:flex items-center gap-2">
              <div className="h-px w-12 bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Scroll for more</span>
              <div className="h-px w-12 bg-slate-200"></div>
           </div>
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
