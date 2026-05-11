'use client';

import dynamic from 'next/dynamic';

import { HeroSearch } from "@/components/hero-search";
import { JobCategories } from "@/components/home/job-categories";
import { TabbedUpdates } from "@/components/home/tabbed-updates";

const WhyChooseUs = dynamic(() => import("@/components/home/why-choose-us").then(mod => mod.WhyChooseUs));
const ImportantUpdates = dynamic(() => import("@/components/home/important-updates").then(mod => mod.ImportantUpdates));
const WebsiteStats = dynamic(() => import("@/components/home/website-stats").then(mod => mod.WebsiteStats));
const JobAlert = dynamic(() => import("@/components/home/job-alert").then(mod => mod.JobAlert));
const FaqSection = dynamic(() => import("@/components/home/faq-section").then(mod => mod.FaqSection));

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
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
    return query(collection(db, 'jobs'), limit(50));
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

  const combinedUpdates = useMemo(() => {
    const news = (updates || []).map(u => ({
      ...u,
      type: 'News'
    }));
    
    const latestJobs = (jobs || []).slice(0, 5).map(job => ({
      id: job.id,
      title: `New Job: ${job.title}`,
      url: `/jobs/${job.slug || job.id}`,
      publicationDate: job.createdAt || job.postedDate,
      relatedEntityType: 'jobs' as const,
      type: 'Job'
    }));

    return [...news, ...latestJobs].sort((a, b) => {
      const dateA = toDate(a.publicationDate || (a as any).createdAt);
      const dateB = toDate(b.publicationDate || (b as any).createdAt);
      return dateB.getTime() - dateA.getTime();
    });
  }, [updates, jobs]);

  const isCombinedLoading = jobsLoading || resultsLoading || admitCardsLoading || answerKeysLoading;

  return (
    <>
      <HeroSearch updates={combinedUpdates as any} />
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
