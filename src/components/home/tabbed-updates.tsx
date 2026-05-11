'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
<<<<<<< HEAD
import { ArrowRight, Sparkles, Briefcase, Award, Ticket, KeySquare, Calendar, BookText, Users, Clock } from 'lucide-react';
import { JobPosting, JobResult, AdmitCard, AnswerKey } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
=======
import { ArrowRight, Briefcase, Award, Ticket, KeySquare } from 'lucide-react';
import { JobPosting, JobResult, AdmitCard, AnswerKey } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useState } from 'react';
import { UpdateCard } from '@/components/update-card';
>>>>>>> 814635aa7cf5838895836361524668522dc318ab

interface TabbedUpdatesProps {
  jobs: JobPosting[] | null;
  results: JobResult[] | null;
  admitCards: AdmitCard[] | null;
  answerKeys: AnswerKey[] | null;
  isLoading: boolean;
}

<<<<<<< HEAD
const getCategoryStyles = (category: string) => {
  const cat = category?.toLowerCase() || 'other';
  if (cat.includes('job')) return { border: 'border-l-emerald-600', accent: 'text-emerald-600' };
  if (cat.includes('result')) return { border: 'border-l-blue-600', accent: 'text-blue-600' };
  if (cat.includes('admit')) return { border: 'border-l-purple-600', accent: 'text-purple-600' };
  if (cat.includes('answer')) return { border: 'border-l-orange-600', accent: 'text-orange-600' };
  return { border: 'border-l-primary', accent: 'text-primary' };
};

const toDate = (date: any): Date | null => {
  if (!date) return null;
  try {
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    return isNaN(d.getTime()) ? null : d;
  } catch (e) {
    return null;
  }
};

const isNew = (dateString?: any): boolean => {
  const date = toDate(dateString);
  if (!date) return false;
  try {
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

const formatDate = (dateString?: any) => {
    const date = toDate(dateString);
    if (!date) return 'N/A';
    try {
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return 'N/A';
    }
};

const UpdateCard = ({ item, category }: { item: any; category: string }) => {
    const isJob = category === 'jobs';
    const link = `/${category.replace('_', '-')}/${item.id}`;
    const styles = getCategoryStyles(category);

    const date = isJob 
        ? (item.importantDates?.find((d:any) => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date) 
        : (item.postedDate || item.resultDate || item.releaseDate || item.summary?.examDate || item.summary?.resultDate);
    
    const daysRemaining = isJob ? getDaysRemaining(date) : null;
    const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;
    
    const effectiveDate = item.createdAt || item.postedDate || item.releaseDate; 
    const publishDate = toDate(effectiveDate);

    const qualification = isJob ? (item.eligibility?.qualification || (item as any).minQualification) : null;
    const totalVacancy = isJob ? (item.vacancy?.total || (item as any).totalPosts) : null;

    return (
        <Link href={link} className="block group h-full">
            <div className={cn(
                "bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all h-full flex flex-col border-l-4",
                styles.border
            )}>
                <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 pr-2">
                        <h4 className="font-bold text-primary group-hover:text-accent text-[13px] sm:text-base leading-tight line-clamp-2 transition-colors">{item.title}</h4>
                    </div>
                    <div className="flex-shrink-0 text-right">
                        {isNew(effectiveDate) && (
                            <div className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] sm:text-[9px] font-bold bg-red-50 text-red-600 border border-red-100">
                                <Sparkles className="size-2 sm:size-2.5" />
                                NEW
                            </div>
                        )}
                    </div>
                </div>

                <div className={cn('flex items-center gap-1 text-[9px] sm:text-[10px] font-bold mb-3', (isJob && isUrgent) ? 'text-red-500' : 'text-muted-foreground')}>
                    <Calendar className="size-2.5 sm:size-3" />
                    <span>{isJob ? 'Last Date: ' : ''}{formatDate(date)}</span>
                </div>

                <div className="mt-auto pt-3 border-t border-gray-100 flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1 text-[9px] sm:text-[10px] text-gray-500 font-medium">
                    {isJob ? (
                        <>
                            {item.authority && (
                                <div className="flex items-center gap-1">
                                    <Briefcase className="size-2.5 sm:size-3 text-gray-400" />
                                    <span className="line-clamp-1">{item.authority}</span>
                                </div>
                            )}
                             {qualification && (
                                <div className="flex items-center gap-1">
                                    <BookText className="size-2.5 sm:size-3 text-gray-400" />
                                    <span className="truncate max-w-[60px] sm:max-w-[80px]">{qualification}</span>
                                </div>
                            )}
                            {totalVacancy && (
                                <div className="flex items-center gap-1">
                                    <Users className="size-2.5 sm:size-3 text-gray-400" />
                                    <span>{totalVacancy} Posts</span>
                                </div>
                            )}
                        </>
                    ) : (
                       (item.examName || item.organization) && (
                        <div className="flex items-center gap-1">
                            <Briefcase className="size-2.5 sm:size-3 text-gray-400" />
                            <span className="line-clamp-1">{item.examName || item.organization}</span>
                        </div>
                       )
                    )}
                </div>
                
                <div className="mt-2 flex items-center gap-1 text-[8px] sm:text-[9px] text-gray-400 italic">
                    <Clock className="size-2 sm:size-2.5" />
                    <span>{publishDate ? formatDistanceToNow(publishDate, { addSuffix: true }) : ''}</span>
                </div>
            </div>
        </Link>
    );
};

const SkeletonGrid = ({ columns = 4 }: { columns?: number }) => (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-${columns} gap-4`}>
        {Array.from({ length: columns * 2 }).map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm h-32">
=======
const SkeletonGrid = ({ columns = 4 }: { columns?: number }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2 mb-4" />
                <div className="mt-auto pt-3 border-t">
                    <Skeleton className="h-3 w-full" />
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
    <section className="py-10 sm:py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Tabs defaultValue="jobs" className="w-full" onValueChange={(value) => setActiveTab(value)}>
<<<<<<< HEAD
          <div className="sticky top-[64px] sm:top-[79px] z-30 bg-background/80 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pb-4 border-b text-center">
             {/* LIVE INDICATOR */}
             <div className="flex items-center justify-center gap-1.5 pt-4 mb-2">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                <span className="text-[10px] sm:text-xs font-extrabold text-red-600 tracking-widest uppercase flex items-center gap-1">
                    Live
                </span>
             </div>

             <div className="max-w-4xl mx-auto flex justify-center">
                <div className="w-full sm:w-auto overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] py-2">
                    <TabsList className="h-10 sm:h-auto p-1 sm:p-1.5 bg-primary/10 rounded-xl w-full sm:w-auto flex">
                        <TabsTrigger value="jobs" className="px-3 sm:px-6 py-1.5 sm:py-2 text-[11px] sm:text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-1.5 sm:gap-2 whitespace-nowrap"><Briefcase className="size-3 sm:size-4"/>Latest Jobs</TabsTrigger>
                        <TabsTrigger value="results" className="px-3 sm:px-6 py-1.5 sm:py-2 text-[11px] sm:text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-1.5 sm:gap-2 whitespace-nowrap"><Award className="size-3 sm:size-4"/>Results</TabsTrigger>
                        <TabsTrigger value="admitCards" className="px-3 sm:px-6 py-1.5 sm:py-2 text-[11px] sm:text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-1.5 sm:gap-2 whitespace-nowrap"><Ticket className="size-3 sm:size-4"/>Admit Cards</TabsTrigger>
                        <TabsTrigger value="answerKeys" className="px-3 sm:px-6 py-1.5 sm:py-2 text-[11px] sm:text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial gap-1.5 sm:gap-2 whitespace-nowrap"><KeySquare className="size-3 sm:size-4"/>Answer Keys</TabsTrigger>
=======
          <div className="md:sticky top-[79px] z-30 bg-background/95 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pb-4 border-b">
             <div className="max-w-4xl mx-auto flex justify-center">
                <div className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-1 -mb-1 px-1 -mx-1">
                    <TabsList className="h-auto p-1.5 bg-primary/5 rounded-xl w-max min-w-full sm:min-w-0 sm:w-auto mx-auto flex">
                        <TabsTrigger value="jobs" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Briefcase className="w-4 h-4 shrink-0"/>Latest Jobs</TabsTrigger>
                        <TabsTrigger value="results" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Award className="w-4 h-4 shrink-0"/>Results</TabsTrigger>
                        <TabsTrigger value="admitCards" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><Ticket className="w-4 h-4 shrink-0"/>Admit Cards</TabsTrigger>
                        <TabsTrigger value="answerKeys" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial flex gap-2"><KeySquare className="w-4 h-4 shrink-0"/>Answer Keys</TabsTrigger>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                    </TabsList>
                </div>
             </div>
          </div>
          
          <div className="mx-auto max-w-2xl text-center my-8 sm:my-12 px-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {headings[activeTab as keyof typeof headings]}
            </h2>
            <p className="mt-2 sm:mt-4 text-sm sm:text-lg text-muted-foreground">
              All important updates at a glance.
            </p>
          </div>
          
<<<<<<< HEAD
          <div className="mt-6 sm:mt-8">
            <TabsContent value="jobs" className="animate-in fade-in duration-300 outline-none">
                {isLoading ? <SkeletonGrid /> : 
                    !jobs || jobs.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No jobs available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
=======
          <div className="mt-8">
            <TabsContent value="jobs" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid /> : 
                    !jobs || jobs.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No jobs available right now.</div> :
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                        {jobs.map((job) => <UpdateCard key={job.id} item={job} category="jobs" />)}
                    </div>
                }
              <div className="mt-8 sm:mt-10 text-center">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold" asChild>
                  <Link href="/jobs">View All Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

<<<<<<< HEAD
            <TabsContent value="results" className="animate-in fade-in duration-300 outline-none">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !results || results.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No results available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
=======
            <TabsContent value="results" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid /> :
                    !results || results.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No results available right now.</div> :
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                        {results.map((res) => <UpdateCard key={res.id} item={res} category="results" />)}
                    </div>
                }
               <div className="mt-8 sm:mt-10 text-center">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold" asChild>
                  <Link href="/results">View All Results <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

<<<<<<< HEAD
            <TabsContent value="admitCards" className="animate-in fade-in duration-300 outline-none">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !admitCards || admitCards.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No admit cards available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
=======
            <TabsContent value="admitCards" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid /> :
                    !admitCards || admitCards.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No admit cards available right now.</div> :
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                        {admitCards.map((ac) => <UpdateCard key={ac.id} item={ac} category="admit-cards" />)}
                    </div>
                }
               <div className="mt-8 sm:mt-10 text-center">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold" asChild>
                  <Link href="/admit-cards">View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>
            
<<<<<<< HEAD
            <TabsContent value="answerKeys" className="animate-in fade-in duration-300 outline-none">
                {isLoading ? <SkeletonGrid columns={3} /> :
                    !answerKeys || answerKeys.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No answer keys available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
=======
            <TabsContent value="answerKeys" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid /> :
                    !answerKeys || answerKeys.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No answer keys available right now.</div> :
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                        {answerKeys.map((ak) => <UpdateCard key={ak.id} item={ak} category="answer-keys" />)}
                    </div>
                }
               <div className="mt-8 sm:mt-10 text-center">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold" asChild>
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
