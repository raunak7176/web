'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles, Briefcase, Award, Ticket, KeySquare, Calendar, BookText, User, Cake, Users } from 'lucide-react';
import { JobPosting, JobResult, AdmitCard, AnswerKey } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

// Props for the main component
interface TabbedUpdatesProps {
  jobs: JobPosting[] | null;
  results: JobResult[] | null;
  admitCards: AdmitCard[] | null;
  answerKeys: AnswerKey[] | null;
  isLoading: boolean;
}

const isNew = (dateString?: string): boolean => {
  if (!dateString) return false;
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  } catch (e) {
    return false;
  }
};

const getDaysRemaining = (dateString?: string): number => {
    if (!dateString) return 999;
    try {
        const date = new Date(dateString);
        const now = new Date();
        const diff = date.getTime() - now.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    } catch {
        return 999;
    }
};

const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return 'N/A';
    }
};

const UpdateCard = ({ item, category }: { item: any; category: string }) => {
    const isJob = category === 'jobs';
    const link = `/${category}/${item.slug || item.id}`;

    // Date logic
    const date = isJob 
        ? (item.importantDates?.find((d:any) => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || item.lastDate) 
        : (item.postedDate || item.resultDate || item.releaseDate);
    
    const daysRemaining = isJob ? getDaysRemaining(date) : null;
    const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;
    
    const effectiveDate = item.createdAt || item.postedDate || item.releaseDate; 

    // Enhanced Normalization for Jobs
    const qualification = isJob ? (item.eligibility?.qualification || item.minQualification || item.minQual || 'Check Details') : null;
    const minAge = isJob ? (item.eligibility?.minAge || item.minAge) : null;
    const maxAge = isJob ? (item.eligibility?.maxAge || item.maxAge) : null;
    const ageLimit = (minAge && maxAge) ? `${minAge}-${maxAge} Yrs` : (item.ageLimit || null);
    
    const totalVacancy = isJob ? (item.vacancy?.total || item.totalVacancy || item.vacancyTotal || item.totalPosts) : null;

    return (
        <Link href={link} className="block group h-full">
            <div className={cn(
                "relative bg-white p-5 rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 h-full flex flex-col",
                "hover:shadow-xl hover:border-primary/30 hover:-translate-y-1",
                isJob && "border-t-4 border-t-primary"
            )}>
                {/* Badge Section */}
                <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-wrap gap-2">
                        {isNew(effectiveDate) && (
                            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black bg-green-50 text-green-600 border border-green-100 uppercase tracking-wider">
                                <Sparkles className="size-3" />
                                New
                            </span>
                        )}
                        {isJob && isUrgent && (
                            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black bg-red-50 text-red-600 border border-red-100 uppercase tracking-wider animate-pulse">
                                Urgent
                            </span>
                        )}
                    </div>
                    <div className={cn(
                        'flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest',
                        (isJob && isUrgent) ? 'text-red-500' : 'text-slate-400'
                    )}>
                        <Calendar className="size-3" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>

                {/* Title */}
                <div className="mb-4 flex-1">
                    <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-base leading-tight line-clamp-2">
                        {item.title}
                    </h4>
                    {item.authority && (
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 line-clamp-1">
                            {item.authority}
                        </p>
                    )}
                </div>

                {/* Info Grid */}
                {isJob && (
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-50 mt-auto">
                        <div className="flex items-center gap-2 min-w-0">
                            <div className="size-7 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                                <BookText className="size-3.5" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Qual.</p>
                                <p className="text-[11px] font-semibold text-slate-700 truncate">{qualification}</p>
                            </div>
                        </div>
                        {totalVacancy && (
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="size-7 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                                    <Users className="size-3.5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Vacancies</p>
                                    <p className="text-[11px] font-semibold text-slate-700 truncate">{totalVacancy}</p>
                                </div>
                            </div>
                        )}
                        {ageLimit && (
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="size-7 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                                    <Cake className="size-3.5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">Age</p>
                                    <p className="text-[11px] font-semibold text-slate-700 truncate">{ageLimit}</p>
                                </div>
                            </div>
                        )}
                        <div className="flex items-center gap-2 min-w-0">
                            <div className="size-7 rounded-lg bg-primary/5 flex items-center justify-center shrink-0 text-primary">
                                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[9px] font-bold text-primary uppercase leading-none mb-1">Action</p>
                                <p className="text-[11px] font-bold text-primary truncate">Details</p>
                            </div>
                        </div>
                    </div>
                )}

                {!isJob && (
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                        <div className="flex items-center gap-2">
                             <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Briefcase className="size-4" />
                             </div>
                             <span className="text-xs font-bold text-slate-600 truncate max-w-[120px]">{item.examName || item.authority || 'Exam Update'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-primary font-bold text-xs uppercase tracking-wider group-hover:underline underline-offset-4">
                            View <ArrowRight className="size-3" />
                        </div>
                    </div>
                )}
            </div>
        </Link>
    );
};


const SkeletonGrid = ({ columns = 3 }: { columns?: number }) => (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns} gap-4`}>
        {Array.from({ length: columns * 2 }).map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2 mb-4" />
                <div className="flex justify-between items-center">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-4 w-24" />
                </div>
            </div>
        ))}
    </div>
);


export function TabbedUpdates({ jobs, results, admitCards, answerKeys, isLoading }: TabbedUpdatesProps) {
  const [activeTab, setActiveTab] = useState('jobs');

  const headings = {
    jobs: 'Latest Government Jobs',
    results: 'Latest Results',
    admitCards: 'Latest Admit Cards',
    answerKeys: 'Latest Answer Keys'
  };

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Tabs defaultValue="jobs" className="w-full" onValueChange={(value) => setActiveTab(value)}>
          <div className="md:sticky top-[79px] z-30 bg-background/95 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pb-4 border-b">
             <div className="max-w-4xl mx-auto flex justify-center">
                <div className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-1 -mb-1 px-1 -mx-1">
                    <TabsList className="h-auto p-1.5 bg-primary/5 rounded-xl w-max min-w-full sm:min-w-0 sm:w-auto mx-auto flex">
                        <TabsTrigger value="jobs" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Briefcase className="w-4 h-4 shrink-0"/>Latest Jobs</TabsTrigger>
                        <TabsTrigger value="results" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Award className="w-4 h-4 shrink-0"/>Results</TabsTrigger>
                        <TabsTrigger value="admitCards" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Ticket className="w-4 h-4 shrink-0"/>Admit Cards</TabsTrigger>
                        <TabsTrigger value="answerKeys" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><KeySquare className="w-4 h-4 shrink-0"/>Answer Keys</TabsTrigger>
                    </TabsList>
                </div>
             </div>
          </div>
          
          <div className="mx-auto max-w-2xl text-center my-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {headings[activeTab as keyof typeof headings]}
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              All important updates at a glance.
            </p>
          </div>
          
          <div className="mt-8">
            <TabsContent value="jobs" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={4} /> : 
                    !jobs || jobs.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No jobs available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {jobs.map((job) => <UpdateCard key={job.id} item={job} category="jobs" />)}
                    </div>
                }
              <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/jobs">View All Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="results" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !results || results.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No results available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {results.map((res) => <UpdateCard key={res.id} item={res} category="results" />)}
                    </div>
                }
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/results">View All Results <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="admitCards" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !admitCards || admitCards.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No admit cards available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {admitCards.map((ac) => <UpdateCard key={ac.id} item={ac} category="admit-cards" />)}
                    </div>
                }
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/admit-cards">View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="answerKeys" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !answerKeys || answerKeys.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No answer keys available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {answerKeys.map((ak) => <UpdateCard key={ak.id} item={ak} category="answer-keys" />)}
                    </div>
                }
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/answer-keys">View All Answer Keys <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
