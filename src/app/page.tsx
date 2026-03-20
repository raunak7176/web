'use client';
import { HeroSearch } from "@/components/hero-search";
import { JobCategories } from "@/components/home/job-categories";
import { TabbedUpdates } from "@/components/home/tabbed-updates";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ImportantUpdates } from "@/components/home/important-updates";
import { JobAlert } from "@/components/home/job-alert";
import { WebsiteStats } from "@/components/home/website-stats";
import { FaqSection } from "@/components/home/faq-section";

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit, orderBy } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, BreakingNews, AnswerKey } from '@/lib/types';
import { useMemo } from 'react';


export default function Home() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), limit(8));
  }, [db]);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  
  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), limit(8));
  }, [db]);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  
  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), limit(8));
  }, [db]);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);

  const answerKeysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer_keys'), limit(8));
  }, [db]);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);

  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), orderBy('publicationDate', 'desc'), limit(5));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);

  const clientSort = (a: any, b: any) => {
    const dateA = a.postedDate || a.resultDate || a.releaseDate;
    const dateB = b.postedDate || b.resultDate || b.releaseDate;
    if (dateA && dateB) {
      return new Date(dateB).getTime() - new Date(dateA).getTime();
    }
    if (dateA) return -1;
    if (dateB) return 1;
    return 0;
  };

  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs].sort(clientSort);
  }, [jobs]);

  const sortedResults = useMemo(() => {
    if (!results) return [];
    return [...results].sort(clientSort);
  }, [results]);

  const sortedAdmitCards = useMemo(() => {
    if (!admitCards) return [];
    return [...admitCards].sort(clientSort);
  }, [admitCards]);
  
  const sortedAnswerKeys = useMemo(() => {
    if (!answerKeys) return [];
    return [...answerKeys].sort(clientSort);
  }, [answerKeys]);

  const sortedUpdates = useMemo(() => {
    if (!updates) return [];
    return [...updates].sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  }, [updates]);
  
  const isCombinedLoading = jobsLoading || resultsLoading || admitCardsLoading || answerKeysLoading;

  return (
    <>
      <HeroSearch />
      <JobCategories />
      <TabbedUpdates 
        jobs={sortedJobs} 
        results={sortedResults} 
        admitCards={sortedAdmitCards}
        answerKeys={sortedAnswerKeys}
        isLoading={isCombinedLoading} 
      />
      <WhyChooseUs />
      <ImportantUpdates updates={sortedUpdates} isLoading={updatesLoading} />
       <WebsiteStats 
        jobsCount={15000}
        studentsCount={50000}
        departmentsCount={300}
      />
      <JobAlert />
      <FaqSection />
    </>
  );
}
