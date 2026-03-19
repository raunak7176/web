'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { JobPosting, JobResult, AdmitCard, AnswerKey } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useState, useMemo } from 'react';

// Props for the main component
interface TabbedUpdatesProps {
  jobs: JobPosting[] | null;
  results: JobResult[] | null;
  admitCards: AdmitCard[] | null;
  answerKeys: AnswerKey[] | null;
  isLoading: boolean;
}

// Item type for rendering
type UpdateItem = {
  id: string;
  title: string;
  date: string;
  url: string;
};

const isNew = (dateString: string): boolean => {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3; // Consider 'new' if within 3 days
  } catch (e) {
    return false;
  }
};

// A generic component to render a list of items
const UpdateList = ({ items, isLoading }: { items: UpdateItem[] | null, isLoading: boolean }) => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-10 bg-white rounded-2xl border border-dashed">
        No updates available right now.
      </div>
    );
  }
  
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Link href={item.url} key={item.id} className="group block">
          <div className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all flex items-center gap-4">
            <div className="flex-grow">
              <p className="font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors">{item.title}</p>
            </div>
            {isNew(item.date) && (
               <div className="flex-shrink-0 flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-green-100 text-green-700">
                <Sparkles className="size-3" />
                NEW
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};


export function TabbedUpdates({ jobs, results, admitCards, answerKeys, isLoading }: TabbedUpdatesProps) {
  const [activeTab, setActiveTab] = useState('jobs');

  const headings = {
    jobs: 'Latest Government Jobs',
    results: 'Latest Results',
    admitCards: 'Latest Admit Cards',
    answerKeys: 'Latest Answer Keys'
  };
  
  const jobItems = useMemo(() => 
    jobs?.map(j => ({ id: j.id, title: j.title, date: j.postedDate, url: `/jobs/${j.id}` }))
  , [jobs]);

  const resultItems = useMemo(() =>
    results?.map(r => ({ id: r.id, title: r.title, date: r.postedDate, url: `/results/${r.id}` }))
  , [results]);

  const admitCardItems = useMemo(() =>
    admitCards?.map(a => ({ id: a.id, title: a.title, date: a.postedDate, url: `/admit-cards/${a.id}` }))
  , [admitCards]);

  const answerKeyItems = useMemo(() =>
    answerKeys?.map(a => ({ id: a.id, title: a.title, date: a.postedDate, url: `/answer-keys/${a.id}` }))
  , [answerKeys]);

  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <Tabs defaultValue="jobs" className="w-full" onValueChange={(value) => setActiveTab(value)}>
          <div className="md:sticky top-[79px] z-30 bg-slate-50/90 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pb-4">
             <div className="max-w-4xl mx-auto flex justify-center">
                <div className="w-full sm:w-auto overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <TabsList className="h-auto p-1.5 bg-primary/10 rounded-xl w-full sm:w-auto">
                        <TabsTrigger value="jobs" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial">Latest Jobs</TabsTrigger>
                        <TabsTrigger value="results" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial">Results</TabsTrigger>
                        <TabsTrigger value="admitCards" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial">Admit Cards</TabsTrigger>
                        <TabsTrigger value="answerKeys" className="px-4 sm:px-6 py-2 text-sm sm:text-base font-semibold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md rounded-lg flex-1 sm:flex-initial hidden md:flex">Answer Keys</TabsTrigger>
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
          
          <div className="mt-8 max-w-4xl mx-auto">
            <TabsContent value="jobs" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              <UpdateList items={jobItems} isLoading={isLoading} />
              <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/jobs">View All Jobs <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="results" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              <UpdateList items={resultItems} isLoading={isLoading} />
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/results">View All Results <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="admitCards" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              <UpdateList items={admitCardItems} isLoading={isLoading} />
               <div className="mt-8 text-center">
                <Button variant="outline" asChild>
                  <Link href="/admit-cards">View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="answerKeys" className="data-[state=active]:animate-in data-[state=active]:fade-in-50 duration-300">
              <UpdateList items={answerKeyItems} isLoading={isLoading} />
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
