'use client';

import { JobPosting } from '@/lib/types';
import { UpdateCard } from '@/components/update-card';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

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

interface JobsClientProps {
  initialData: JobPosting[];
}

export function JobsClient({ initialData }: JobsClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredJobs = useMemo(() => {
    let currentJobs = [...initialData];

    if (searchTerm) {
      currentJobs = currentJobs.filter(
        (job) =>
          (job.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
          (job.authority || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      currentJobs = currentJobs.filter(
        (job) =>
          job.category === selectedCategory ||
          ((job as any).categories && (job as any).categories.includes(selectedCategory))
      );
    }

    return currentJobs.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime());
  }, [initialData, searchTerm, selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* HERO SECTION */}
      <div className="bg-primary pt-5 pb-12 md:pt-12 md:pb-24 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2.5 sm:mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
                Live Updates
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-headline font-extrabold tracking-tight mb-1.5 sm:mb-3 leading-tight">
                Latest Government <span className="text-accent italic">Jobs</span> 2026
              </h1>
              <p className="text-xs sm:text-base md:text-lg text-primary-foreground/80 font-medium max-w-xl">
                Verified sarkari vacancies across Central &amp; State government departments.
              </p>
            </div>

            <div className="hidden lg:block">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{initialData.length}</p>
                  <p className="text-[11px] text-primary-foreground/60 uppercase font-bold tracking-wider">Active Jobs</p>
                </div>
                <div className="w-px h-9 bg-white/10" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">Daily</p>
                  <p className="text-[11px] text-primary-foreground/60 uppercase font-bold tracking-wider">Verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 -mt-8 md:-mt-14 relative z-20">
        {/* COMPACT SEARCH & FILTER BAR */}
        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="p-2 md:p-2 bg-slate-50/50">
            <form className="flex flex-col lg:flex-row items-stretch gap-2" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-1 group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 size-4 md:size-5 transition-colors group-focus-within:text-primary" />
                <Input
                  placeholder="Search by Job Title, Authority, or Keyword..."
                  className="h-10 md:h-12 pl-10 md:pl-11 rounded-lg md:rounded-xl bg-white border-slate-200/80 focus:border-primary/30 text-sm md:text-base font-medium placeholder:text-slate-400 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 sm:flex gap-2 lg:w-2/5">
                <Select onValueChange={setSelectedCategory} defaultValue="all">
                  <SelectTrigger className="h-10 md:h-12 px-3 md:px-4 rounded-lg md:rounded-xl bg-white border-slate-200/80 text-xs sm:text-sm text-slate-700 font-semibold transition-all">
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

                <Button
                  type="submit"
                  className="h-10 md:h-12 px-4 md:px-7 rounded-lg md:rounded-xl bg-slate-900 text-white font-bold text-xs sm:text-sm md:text-base hover:bg-black transition-all active:scale-[0.98]"
                >
                  Find Jobs
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="flex items-center justify-between mt-5 mb-3 md:mt-10 md:mb-6">
          <div>
            <h2 className="text-lg md:text-2xl font-bold text-foreground">Available Vacancies</h2>
            <p className="text-muted-foreground text-xs md:text-sm font-medium">
              Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'position' : 'positions'}
            </p>
          </div>
        </div>

        {filteredJobs && filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {filteredJobs.map((rawJob) => {
              const job = normalizeJobData(rawJob);
              return <UpdateCard key={job.id} item={job} category="jobs" />;
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed">
            <p className="text-sm text-muted-foreground font-medium">
              No jobs found matching your criteria. Please adjust your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
