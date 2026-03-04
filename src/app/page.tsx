'use client';

import { Hero } from '@/components/Hero';
import { CategoryGrid } from '@/components/CategoryGrid';
import { JobCard } from '@/components/JobCard';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemo } from 'react';

export default function Home() {
  const db = useFirestore();
  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), limit(50));
  }, [db]);

  const { data: jobs, isLoading } = useCollection<JobPosting>(jobsQuery);

  const latestJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs]
      .sort((a, b) => {
        try {
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        } catch (e) {
          return 0;
        }
      })
      .slice(0, 4);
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
    <div className="pb-0 overflow-x-hidden">
      <Hero />
      <CategoryGrid />
      
      {/* Latest Jobs Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-xs mb-3">
                <Sparkles className="w-4 h-4" />
                Opportunities
              </div>
              <h2 className="text-3xl md:text-5xl font-headline font-bold text-gray-900 tracking-tight">
                Latest Government Jobs
              </h2>
            </div>
            <Button variant="ghost" asChild className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-bold text-lg">
              <Link href="/jobs">
                Browse All Jobs <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-[320px] rounded-2xl" />
              ))
            ) : latestJobs && latestJobs.length > 0 ? (
                latestJobs.map((job) => (
                  <JobCard 
                    key={job.id} 
                    job={{
                      id: job.id,
                      title: job.title,
                      organization: job.organization,
                      lastDate: job.applicationEndDate,
                      isNew: isJobNew(job.postedDate),
                    }} 
                  />
                ))
            ) : (
                <div className="col-span-4 text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
                    <p className="text-gray-500 font-medium">No jobs available right now.</p>
                </div>
            )}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Final Call to Action */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[100px] -mr-48 -mt-48 opacity-50" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-700 rounded-full blur-[100px] -ml-48 -mb-48 opacity-50" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-white mb-6 leading-tight">
              तैयारी जीत की, JobCompass Pro के साथ
            </h2>
            <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Get instant notifications on your mobile for every new job post, result, and scholarship alert.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-12 py-5 rounded-[2rem] transition-all shadow-xl text-xl">
                Join Telegram Channel
              </button>
              <button className="bg-white text-blue-600 hover:bg-blue-50 font-extrabold px-12 py-5 rounded-[2rem] transition-all shadow-xl text-xl border-2 border-transparent">
                Install App (Coming Soon)
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
