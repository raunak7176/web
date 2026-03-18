'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import {
  Briefcase,
  FileText,
  Ticket,
  BookOpen,
  KeyRound,
  GraduationCap,
  Users,
  Train,
  Building,
  Landmark,
  Shield,
  HeartPulse,
  Tractor,
  Wrench
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, AnswerKey, Syllabus, Scholarship } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const categories = [
  { name: 'Jobs', icon: Briefcase, href: '/jobs', collection: 'jobs' as const },
  { name: 'Results', icon: FileText, href: '/results', collection: 'results' as const },
  { name: 'Admit Cards', icon: Ticket, href: '/admit-cards', collection: 'admit_cards' as const },
  { name: 'Syllabus', icon: BookOpen, href: '/syllabus', collection: 'syllabus' as const },
  { name: 'Answer Key', icon: KeyRound, href: '/answer-keys', collection: 'answer_keys' as const },
  { name: 'Scholarships', icon: GraduationCap, href: '/scholarships', collection: 'scholarships' as const },
];

const departments = [
  { name: 'Police Jobs', icon: Users, href: '/category/police', categoryFilter: 'Police' },
  { name: 'Railway Jobs', icon: Train, href: '/category/railway', categoryFilter: 'Railway' },
  { name: 'SSC Jobs', icon: Building, href: '/category/ssc', categoryFilter: 'SSC' },
  { name: 'UPSC Jobs', icon: Landmark, href: '/category/upsc', categoryFilter: 'UPSC' },
  { name: 'Banking Jobs', icon: Landmark, href: '/category/banking', categoryFilter: 'Banking' },
  { name: 'Defence Jobs', icon: Shield, href: '/category/defence', categoryFilter: 'Defence' },
  { name: 'Teaching Jobs', icon: BookOpen, href: '/category/teaching', categoryFilter: 'Teaching' },
  { name: 'Medical Jobs', icon: HeartPulse, href: '/category/medical', categoryFilter: 'Medical' },
  { name: 'Agriculture Jobs', icon: Tractor, href: '/category/agriculture', categoryFilter: 'Agriculture' },
  { name: 'Engineering Jobs', icon: Wrench, href: '/category/engineering', categoryFilter: 'Engineering' },
];

const CategoryCard = ({ item, count, isLoading }: { item: { name: string; icon: React.ElementType; href: string; }, count: number, isLoading: boolean }) => {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className="group block rounded-xl border bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/50"
    >
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex items-center justify-center size-14 rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
            <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">{item.name}</h3>
        {isLoading ? <Skeleton className="h-4 w-8 rounded-md" /> :
        <Badge variant="secondary" className="transition-colors group-hover:bg-primary/20 group-hover:text-primary">
          {count}
        </Badge>}
      </div>
    </Link>
  );
};

export function JobCategories() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => db ? collection(db, 'jobs') : null, [db]);
  const resultsQuery = useMemoFirebase(() => db ? collection(db, 'results') : null, [db]);
  const admitCardsQuery = useMemoFirebase(() => db ? collection(db, 'admit_cards') : null, [db]);
  const syllabusQuery = useMemoFirebase(() => db ? collection(db, 'syllabus') : null, [db]);
  const answerKeysQuery = useMemoFirebase(() => db ? collection(db, 'answer_keys') : null, [db]);
  const scholarshipsQuery = useMemoFirebase(() => db ? collection(db, 'scholarships') : null, [db]);

  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);
  const { data: syllabus, isLoading: syllabusLoading } = useCollection<Syllabus>(syllabusQuery);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);
  const { data: scholarships, isLoading: scholarshipsLoading } = useCollection<Scholarship>(scholarshipsQuery);

  const collectionsData = {
    jobs: { data: jobs, isLoading: jobsLoading },
    results: { data: results, isLoading: resultsLoading },
    admit_cards: { data: admitCards, isLoading: admitCardsLoading },
    syllabus: { data: syllabus, isLoading: syllabusLoading },
    answer_keys: { data: answerKeys, isLoading: answerKeysLoading },
    scholarships: { data: scholarships, isLoading: scholarshipsLoading },
  };

  const departmentCounts = useMemo(() => {
    if (!jobs) return {};
    return departments.reduce((acc, dept) => {
      acc[dept.categoryFilter] = jobs.filter(job => job.category === dept.categoryFilter).length;
      return acc;
    }, {} as Record<string, number>);
  }, [jobs]);

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary mb-4">
                EXPLORE JOBS
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Find Your Next Big Opportunity
            </h2>
        </div>

        <Tabs defaultValue="category" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 p-1 h-auto rounded-xl">
            <TabsTrigger value="category" className="py-2.5 rounded-lg">By Category</TabsTrigger>
            <TabsTrigger value="department" className="py-2.5 rounded-lg">By Department</TabsTrigger>
          </TabsList>
          
          <TabsContent value="category" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((item) => (
                <CategoryCard 
                  key={item.name} 
                  item={item} 
                  count={collectionsData[item.collection]?.data?.length || 0}
                  isLoading={collectionsData[item.collection]?.isLoading}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="department" className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
               {departments.map((item) => (
                <CategoryCard 
                  key={item.name} 
                  item={item}
                  count={departmentCounts[item.categoryFilter] || 0}
                  isLoading={jobsLoading}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}