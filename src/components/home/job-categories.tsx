'use client';

import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import {
  Briefcase,
  Award,
  BookCopy,
  KeySquare,
  GraduationCap,
  Train,
  Building2,
  Landmark,
  Shield,
  Stethoscope,
  Leaf,
  HardHat,
  School,
  ShieldCheck,
  FileText,
  Ticket,
  BookOpen
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, AnswerKey, Syllabus, OtherExam } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const CategoryCard = ({ item, count, isLoading }: { item: { name: string; icon: React.ElementType; href: string; }, count: number, isLoading: boolean }) => {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className="group block rounded-xl border bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-green-50 hover:border-green-200"
    >
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex items-center justify-center size-14 rounded-full bg-primary/10 text-primary transition-colors">
            <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">{item.name}</h3>
        {isLoading ? <Skeleton className="h-4 w-12 rounded-md" /> :
        <p className="text-xs font-medium text-muted-foreground">{count} Post{count !== 1 ? 's' : ''}</p>
        }
      </div>
    </Link>
  );
};

const departments = [
  { name: 'Police', icon: Shield, href: '/category/police', categoryFilter: 'Police' },
  { name: 'Railway', icon: Train, href: '/category/railway', categoryFilter: 'Railway' },
  { name: 'SSC', icon: Building2, href: '/category/ssc', categoryFilter: 'SSC' },
  { name: 'UPSC', icon: Landmark, href: '/category/upsc', categoryFilter: 'UPSC' },
  { name: 'Banking', icon: Landmark, href: '/category/banking', categoryFilter: 'Banking' },
  { name: 'Defence', icon: ShieldCheck, href: '/category/defence', categoryFilter: 'Defence' },
  { name: 'Teaching', icon: School, href: '/category/teaching', categoryFilter: 'Teaching' },
  { name: 'Medical', icon: Stethoscope, href: '/category/medical', categoryFilter: 'Medical' },
  { name: 'Agriculture', icon: Leaf, href: '/category/agriculture', categoryFilter: 'Agriculture' },
  { name: 'Engineering', icon: HardHat, href: '/category/engineering', categoryFilter: 'Engineering' },
];

const categories = [
    { name: 'Jobs', icon: Briefcase, href: '/jobs', collection: 'jobs' as const },
    { name: 'Results', icon: Award, href: '/results', collection: 'results' as const },
    { name: 'Admit Cards', icon: Ticket, href: '/admit-cards', collection: 'admit_cards' as const },
    { name: 'Syllabus', icon: BookCopy, href: '/syllabus', collection: 'syllabus' as const },
    { name: 'Answer Key', icon: KeySquare, href: '/answer-keys', collection: 'answer-keys' as const },
    { name: 'Other Exams', icon: BookOpen, href: '/other-exams', collection: 'other_exams' as const },
];

export function JobCategories() {
  const db = useFirestore();

  const animatedWords = useMemo(() => [
    { text: 'Jobs', href: '/jobs' },
    { text: 'Results', href: '/results' },
    { text: 'Admit Cards', href: '/admit-cards' },
    { text: 'Syllabus', href: '/syllabus' },
    { text: 'Other Exams', href: '/other-exams' },
    { text: 'Answer Keys', href: '/answer-keys' },
  ], []);

  const animatedWordsWithLoop = useMemo(() => [...animatedWords, animatedWords[0]], [animatedWords]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
        setCurrentIndex(prev => prev + 1);
    }, 5000); // 5 seconds
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (currentIndex >= animatedWords.length) {
        setTimeout(() => {
            setIsJumping(true);
            setCurrentIndex(0);
            setTimeout(() => {
                setIsJumping(false);
            }, 50);
        }, 500);
    }
  }, [currentIndex, animatedWords.length]);


  const jobsQuery = useMemoFirebase(() => db ? collection(db, 'jobs') : null, [db]);
  const resultsQuery = useMemoFirebase(() => db ? collection(db, 'results') : null, [db]);
  const admitCardsQuery = useMemoFirebase(() => db ? collection(db, 'admit_cards') : null, [db]);
  const syllabusQuery = useMemoFirebase(() => db ? collection(db, 'syllabus') : null, [db]);
  const answerKeysQuery = useMemoFirebase(() => db ? collection(db, 'answer-keys') : null, [db]);
  const otherExamsQuery = useMemoFirebase(() => db ? collection(db, 'other_exams') : null, [db]);

  const { data: jobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  const { data: results, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);
  const { data: syllabus, isLoading: syllabusLoading } = useCollection<Syllabus>(syllabusQuery);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);
  const { data: otherExams, isLoading: otherExamsLoading } = useCollection<OtherExam>(otherExamsQuery);

  const collectionsData = {
    jobs: { data: jobs, isLoading: jobsLoading },
    results: { data: results, isLoading: resultsLoading },
    admit_cards: { data: admitCards, isLoading: admitCardsLoading },
    syllabus: { data: syllabus, isLoading: syllabusLoading },
    'answer-keys': { data: answerKeys, isLoading: answerKeysLoading },
    other_exams: { data: otherExams, isLoading: otherExamsLoading },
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
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl flex items-center justify-center">
              <span>Browse&nbsp;</span>
              <div className="relative h-10 w-60 sm:w-72 overflow-hidden">
                <div
                  className={`absolute left-0 top-0 w-full ${isJumping ? '' : 'transition-transform duration-500 ease-in-out'}`}
                  style={{ transform: `translateY(-${currentIndex * 2.5}rem)` }}
                >
                  {animatedWordsWithLoop.map((item, index) => (
                    <Link
                      href={item.href}
                      key={`${item.text}-${index}`}
                      className="h-10 text-primary flex items-center justify-center hover:underline"
                    >
                      {item.text}
                    </Link>
                  ))}
                </div>
              </div>
            </h2>
             <p className="mt-2 text-lg text-muted-foreground">
                यहां से श्रेणी और विभाग के अनुसार नौकरियां खोजें
            </p>
        </div>

        <Tabs defaultValue="category" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 p-1 h-auto rounded-xl ring-1 ring-black/5">
            <TabsTrigger value="category" className="py-2.5 rounded-lg data-[state=active]:ring-2 data-[state=active]:ring-foreground data-[state=active]:shadow-md">By Category</TabsTrigger>
            <TabsTrigger value="department" className="py-2.5 rounded-lg data-[state=active]:ring-2 data-[state=active]:ring-foreground data-[state=active]:shadow-md">By Department</TabsTrigger>
          </TabsList>
          
          <TabsContent value="category" className="mt-8 data-[state=active]:animate-in data-[state=active]:fade-in-95 data-[state=active]:slide-in-from-top-4 duration-500">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((item) => (
                <CategoryCard 
                  key={item.name} 
                  item={item} 
                  count={collectionsData[item.collection as keyof typeof collectionsData]?.data?.length || 0}
                  isLoading={collectionsData[item.collection as keyof typeof collectionsData]?.isLoading}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="department" className="mt-8 data-[state=active]:animate-in data-[state=active]:fade-in-95 data-[state=active]:slide-in-from-top-4 duration-500">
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
