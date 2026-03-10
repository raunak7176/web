'use client';
import { CategoryGrid } from "@/components/category-grid"
import { HeroSection } from "@/components/hero-section"
import { LatestJobs } from "@/components/latest-jobs"
import { Newsletter } from "@/components/newsletter"
import { Testimonials } from "@/components/testimonials"
import { WhyChooseUs } from "@/components/why-choose-us"

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { useMemo } from 'react';


export default function Home() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), orderBy('postedDate', 'desc'), limit(8));
  }, [db]);
  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  
  const sortedJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs].sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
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
      <CategoryGrid />
      <LatestJobs jobs={sortedJobs} isLoading={jobsLoading} isJobNew={isJobNew} />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
