'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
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
  // Fetch the latest jobs, we'll sort on the client to be safe
  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    // We fetch a bit more than needed in case some data is bad, then sort and slice.
    return query(collection(db, 'jobs'), limit(20));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const latestJobs = useMemo(() => {
    if (!jobs) return [];
    // Sort on the client-side to handle potential missing or invalid dates gracefully.
    return [...jobs].sort((a, b) => {
        try {
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        } catch (e) {
          // Put problematic records at the end
          return 1;
        }
      }).slice(0, 4); // Take the top 4 latest jobs.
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
