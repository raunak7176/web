'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Briefcase, Award, Ticket, KeySquare } from 'lucide-react';
import { JobPosting, JobResult, AdmitCard, AnswerKey } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useState } from 'react';
import { UpdateCard } from '@/components/update-card';

interface TabbedUpdatesProps {
  jobs: JobPosting[] | null;
  results: JobResult[] | null;
  admitCards: AdmitCard[] | null;
  answerKeys: AnswerKey[] | null;
  isLoading: boolean;
}

const SkeletonGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="bg-white p-3.5 rounded-xl border border-gray-200/80 shadow-sm">
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-1/2 mb-3" />
        <div className="mt-auto pt-2 border-t">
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
    answerKeys: 'Latest Answer Keys',
  };

  return (
    <section className="py-5 sm:py-14 bg-background">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <Tabs defaultValue="jobs" className="w-full" onValueChange={(value) => setActiveTab(value)}>
          <div className="md:sticky top-[79px] z-30 bg-background/95 backdrop-blur-sm -mx-3 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 pb-2.5 sm:pb-4 border-b pt-2 sm:pt-4">
            {/* Live Indicator */}
            <div className="flex justify-center mb-2 sm:mb-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-red-50 border border-red-100/60 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-black text-red-600 uppercase tracking-widest">
                  Live Updates
                </span>
              </div>
            </div>

            <div className="max-w-4xl mx-auto flex justify-center">
              <div className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-0.5">
                <TabsList className="h-auto p-1 bg-primary/5 rounded-xl w-max min-w-full sm:min-w-0 sm:w-auto mx-auto flex">
                  <TabsTrigger
                    value="jobs"
                    className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-lg flex-1 sm:flex-initial flex gap-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    Latest Jobs
                  </TabsTrigger>
                  <TabsTrigger
                    value="results"
                    className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-lg flex-1 sm:flex-initial flex gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    Results
                  </TabsTrigger>
                  <TabsTrigger
                    value="admitCards"
                    className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-lg flex-1 sm:flex-initial flex gap-1.5"
                  >
                    <Ticket className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    Admit Cards
                  </TabsTrigger>
                  <TabsTrigger
                    value="answerKeys"
                    className="px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-lg flex-1 sm:flex-initial flex gap-1.5"
                  >
                    <KeySquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    Answer Keys
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-2xl text-center my-4 sm:my-8 px-2">
            <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-foreground">
              {headings[activeTab as keyof typeof headings]}
            </h2>
            <p className="mt-1 sm:mt-2 text-xs sm:text-base text-muted-foreground">
              All important updates at a glance.
            </p>
          </div>

          <div className="mt-3 sm:mt-6">
            <TabsContent value="jobs" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              {isLoading ? (
                <SkeletonGrid />
              ) : !jobs || jobs.length === 0 ? (
                <div className="text-center text-muted-foreground py-8 bg-white rounded-xl border border-dashed text-sm">
                  No jobs available right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {jobs.map((job) => (
                    <UpdateCard key={job.id} item={job} category="jobs" />
                  ))}
                </div>
              )}
              <div className="mt-5 sm:mt-8 text-center">
                <Button variant="outline" size="default" className="w-full sm:w-auto font-bold h-10 sm:h-11" asChild>
                  <Link href="/jobs">
                    View All Jobs <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="results" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              {isLoading ? (
                <SkeletonGrid />
              ) : !results || results.length === 0 ? (
                <div className="text-center text-muted-foreground py-8 bg-white rounded-xl border border-dashed text-sm">
                  No results available right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {results.map((res) => (
                    <UpdateCard key={res.id} item={res} category="results" />
                  ))}
                </div>
              )}
              <div className="mt-5 sm:mt-8 text-center">
                <Button variant="outline" size="default" className="w-full sm:w-auto font-bold h-10 sm:h-11" asChild>
                  <Link href="/results">
                    View All Results <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="admitCards" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              {isLoading ? (
                <SkeletonGrid />
              ) : !admitCards || admitCards.length === 0 ? (
                <div className="text-center text-muted-foreground py-8 bg-white rounded-xl border border-dashed text-sm">
                  No admit cards available right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {admitCards.map((ac) => (
                    <UpdateCard key={ac.id} item={ac} category="admit-cards" />
                  ))}
                </div>
              )}
              <div className="mt-5 sm:mt-8 text-center">
                <Button variant="outline" size="default" className="w-full sm:w-auto font-bold h-10 sm:h-11" asChild>
                  <Link href="/admit-cards">
                    View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="answerKeys" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              {isLoading ? (
                <SkeletonGrid />
              ) : !answerKeys || answerKeys.length === 0 ? (
                <div className="text-center text-muted-foreground py-8 bg-white rounded-xl border border-dashed text-sm">
                  No answer keys available right now.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {answerKeys.map((ak) => (
                    <UpdateCard key={ak.id} item={ak} category="answer-keys" />
                  ))}
                </div>
              )}
              <div className="mt-5 sm:mt-8 text-center">
                <Button variant="outline" size="default" className="w-full sm:w-auto font-bold h-10 sm:h-11" asChild>
                  <Link href="/answer-keys">
                    View All Answer Keys <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
