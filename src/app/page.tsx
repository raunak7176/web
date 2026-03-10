'use client';
import { HeroSection } from '@/components/home/hero';
import { JobCategories } from '@/components/home/job-categories';
import { LatestJobs } from '@/components/home/latest-jobs';
import { LatestResults } from '@/components/home/latest-results';
import { AdmitCards } from '@/components/home/admit-cards';
import { ImportantUpdates } from '@/components/home/important-updates';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { WebsiteStats } from '@/components/home/website-stats';
import { JobAlert } from '@/components/home/job-alert';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, BreakingNews } from '@/lib/types';

export default function Home() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), orderBy('postedDate', 'desc'), limit(4));
  }, [db]);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);

  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), orderBy('postedDate', 'desc'), limit(3));
  }, [db]);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);

  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), orderBy('postedDate', 'desc'), limit(3));
  }, [db]);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);

  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), orderBy('publicationDate', 'desc'), limit(4));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);
  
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
      <HeroSection />
      <JobCategories />
      <LatestJobs jobs={jobs} isLoading={jobsLoading} isJobNew={isJobNew} />
      <LatestResults results={results} isLoading={resultsLoading} />
      <AdmitCards admitCards={admitCards} isLoading={admitCardsLoading} />
      <ImportantUpdates updates={updates} isLoading={updatesLoading} />
      <WhyChooseUs />
      <WebsiteStats />
      <JobAlert />
    </>
  );
}
