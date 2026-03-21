'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles, Briefcase, Award, Ticket, KeySquare, Calendar, BookText } from 'lucide-react';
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
    const link = `/${category.replace(/([A-Z])/g, '-$1').toLowerCase()}/${item.id}`;
    const isJob = category === 'jobs';
    const date = isJob ? (item.importantDates?.find((d:any) => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date) : (item.resultDate || item.releaseDate || item.postedDate);
    const daysRemaining = isJob ? getDaysRemaining(date) : null;
    const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;
    const effectiveDate = item.createdAt || item.postedDate || item.resultDate || item.releaseDate;


    return (
        <Link href={link} className="block group">
            <div className={cn(
                "bg-white p-4 rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all h-full flex flex-col",
                isJob && "border-t-2 border-t-accent"
            )}>
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-primary group-hover:underline text-sm leading-tight pr-4">{item.title}</h4>
                        {isNew(effectiveDate) && (
                            <div className="flex-shrink-0 flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-green-100 text-green-700">
                                <Sparkles className="size-3" />
                                NEW
                            </div>
                        )}
                    </div>
                    {isJob && item.authority && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{item.authority}</p>}
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                    {isJob ? (
                        <>
                            {item.eligibility?.qualification ? (
                                <div className="flex items-center gap-1.5 bg-gray-100 text-gray-700 font-medium px-2 py-1 rounded-md overflow-hidden">
                                    <BookText className="size-3 shrink-0" />
                                    <span className="truncate">{item.eligibility.qualification}</span>
                                </div>
                            ) : <div />}
                            <div className={cn('flex items-center gap-1.5 font-semibold', isUrgent ? 'text-red-500' : 'text-muted-foreground')}>
                                <Calendar className="size-3" />
                                <span>{formatDate(date)}</span>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Calendar className="size-3" />
                            <span>{formatDate(date)}</span>
                        </div>
                    )}
                </div>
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
          <div className="md:sticky top-[79px] z-30 bg-background/80 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pb-4 border-b">
             <div className="max-w-4xl mx-auto flex justify-center">
                <div className="w-full sm:w-auto overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <TabsList className="h-auto p-1.5 bg-primary/10 rounded-xl w-full sm:w-auto">
                        <TabsTrigger value="jobs" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-2"><Briefcase className="w-4 h-4"/>Latest Jobs</TabsTrigger>
                        <TabsTrigger value="results" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-2"><Award className="w-4 h-4"/>Results</TabsTrigger>
                        <TabsTrigger value="admitCards" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-2"><Ticket className="w-4 h-4"/>Admit Cards</TabsTrigger>
                        <TabsTrigger value="answerKeys" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial hidden md:flex gap-2"><KeySquare className="w-4 h-4"/>Answer Keys</TabsTrigger>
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
                        {admitCards.map((ac) => <UpdateCard key={ac.id} item={ac} category="admitCards" />)}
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
                        {answerKeys.map((ak) => <UpdateCard key={ak.id} item={ak} category="answerKeys" />)}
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
