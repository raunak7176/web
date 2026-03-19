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
    return query(collection(db, 'jobs'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  
  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  
  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);

  const answerKeysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer_keys'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);

  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(5));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);

  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs];
  }, [jobs]);

  const sortedResults = useMemo(() => {
    if (!results) return [];
    return [...results];
  }, [results]);

  const sortedAdmitCards = useMemo(() => {
    if (!admitCards) return [];
    return [...admitCards];
  }, [admitCards]);
  
  const sortedAnswerKeys = useMemo(() => {
    if (!answerKeys) return [];
    return [...answerKeys];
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
