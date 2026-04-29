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


export default function Home() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), orderBy('createdAt', 'desc'), limit(50));
  }, [db]);
  const { data: rawJobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  const jobs = useMemo(() => {
    if (!rawJobs) return null;
    return rawJobs.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()).slice(0, 8);
  }, [rawJobs]);

  
  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), limit(50));
  }, [db]);
  const { data: rawResults, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  const results = useMemo(() => {
    if (!rawResults) return null;
    return rawResults.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawResults]);

  
  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), limit(50));
  }, [db]);
  const { data: rawAdmitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);
  const admitCards = useMemo(() => {
    if (!rawAdmitCards) return null;
    return rawAdmitCards.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawAdmitCards]);


  const answerKeysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer-keys'), limit(50));
  }, [db]);
  const { data: rawAnswerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);
    const answerKeys = useMemo(() => {
    if (!rawAnswerKeys) return null;
    return rawAnswerKeys.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawAnswerKeys]);


  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(5));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);
  
  const isCombinedLoading = jobsLoading || resultsLoading || admitCardsLoading || answerKeysLoading;

  return (
    <>
      <HeroSearch />
      <JobCategories />
      <TabbedUpdates 
        jobs={jobs} 
        results={results} 
        admitCards={admitCards}
        answerKeys={answerKeys}
        isLoading={isCombinedLoading} 
      />
      <WhyChooseUs />
      <ImportantUpdates updates={updates} isLoading={updatesLoading} />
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
