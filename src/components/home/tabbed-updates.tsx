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

const SkeletonGrid = ({ columns = 4 }: { columns?: number }) => (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4`}>
        {Array.from({ length: 10 }).map((_, i) => (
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
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        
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
                {isLoading ? <SkeletonGrid columns={5} /> : 
                    !jobs || jobs.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No jobs available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {jobs.map((job) => <UpdateCard key={job.id} item={job} category="jobs" compact={true} />)}
                    </div>
                }
              <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/jobs">View All Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="results" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={5} /> :
                    !results || results.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No results available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {results.map((res) => <UpdateCard key={res.id} item={res} category="results" compact={true} />)}
                    </div>
                }
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/results">View All Results <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="admitCards" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={5} /> :
                    !admitCards || admitCards.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No admit cards available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {admitCards.map((ac) => <UpdateCard key={ac.id} item={ac} category="admit-cards" compact={true} />)}
                    </div>
                }
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/admit-cards">View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="answerKeys" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
                {isLoading ? <SkeletonGrid columns={5} /> :
                    !answerKeys || answerKeys.length === 0 ? <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">No answer keys available right now.</div> :
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {answerKeys.map((ak) => <UpdateCard key={ak.id} item={ak} category="answer-keys" compact={true} />)}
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
