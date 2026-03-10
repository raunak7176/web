'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit, orderBy } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';

import { HeroSection } from "@/components/hero-section"
import { NewsTicker } from "@/components/news-ticker"
import { CategoryGrid } from "@/components/category-grid"
import { LatestJobs } from "@/components/latest-jobs"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { Newsletter } from "@/components/newsletter"

export default function Home() {
  const db = useFirestore();
  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const latestJobs = useMemo(() => {
    if (!jobs) return[];
    return jobs.slice(0, 8);
  }, [jobs]);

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
      <NewsTicker />
      <CategoryGrid />
      <LatestJobs 
        jobs={latestJobs} 
        isLoading={isLoading} 
        isJobNew={isJobNew} 
      />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
