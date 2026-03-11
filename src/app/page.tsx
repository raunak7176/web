'use client';
import { HeroSearch } from "@/components/hero-search";
import { JobCategories } from "@/components/home/job-categories";
import { LatestJobs } from "@/components/home/latest-jobs";
import { LatestResults } from "@/components/home/latest-results";
import { AdmitCards } from "@/components/home/admit-cards";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ImportantUpdates } from "@/components/home/important-updates";
import { JobAlert } from "@/components/home/job-alert";
import { WebsiteStats } from "@/components/home/website-stats";
import { FaqSection } from "@/components/home/faq-section";

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, BreakingNews } from '@/lib/types';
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
    return query(collection(db, 'results'), limit(5));
  }, [db]);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  
  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), limit(5));
  }, [db]);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);

  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(5));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);

  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs].sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
  }, [jobs]);

  const sortedResults = useMemo(() => {
    if (!results) return [];
    return [...results].sort((a, b) => new Date(b.resultDate).getTime() - new Date(a.resultDate).getTime());
  }, [results]);

  const sortedAdmitCards = useMemo(() => {
    if (!admitCards) return [];
    return [...admitCards].sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
  }, [admitCards]);

  const sortedUpdates = useMemo(() => {
    if (!updates) return [];
    return [...updates].sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  }, [updates]);
  
  const isJobNew = (postedDate: string) => {
    try {
      const postDate = new Date(postedDate);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - postDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    } catch (e) {
      return false;
    }
  };

  return (
    <>
      <HeroSearch />
      <JobCategories />
      <LatestJobs jobs={sortedJobs} isLoading={jobsLoading} isJobNew={isJobNew} />
      <LatestResults results={sortedResults} isLoading={resultsLoading} />
      <AdmitCards admitCards={sortedAdmitCards} isLoading={admitCardsLoading} />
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
