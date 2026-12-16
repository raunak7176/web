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
  Ticket,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JobPosting } from '@/lib/types';

interface CategoryCounts {
  jobs?: number;
  results?: number;
  admit_cards?: number;
  syllabus?: number;
  answer_keys?: number;
  scholarships?: number;
}

interface JobCategoriesProps {
  initialCounts?: CategoryCounts;
  initialJobs?: JobPosting[];
}

const CategoryCard = ({
  item,
  count,
}: {
  item: { name: string; icon: React.ElementType; href: string };
  count: number;
}) => {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className="group block rounded-xl border bg-white p-2.5 sm:p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-green-50 hover:border-green-200"
    >
      <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-3">
        <div className="flex items-center justify-center size-9 sm:size-14 rounded-full bg-primary/10 text-primary transition-colors">
          <Icon className="h-4 w-4 sm:h-7 sm:w-7" />
        </div>
        <h3 className="text-xs sm:text-sm font-bold sm:font-semibold text-foreground leading-tight">
          {item.name}
        </h3>
        <p className="text-[10px] sm:text-xs font-medium text-muted-foreground">
          {count > 0 ? `${count} ${count === 1 ? 'Post' : 'Posts'}` : 'Explore'}
        </p>
      </div>
    </Link>
  );
};

const departments = [
  { name: 'Police Jobs', icon: Shield, href: '/category/police', categoryFilter: 'police' },
  { name: 'Railway Jobs', icon: Train, href: '/category/railway', categoryFilter: 'railway' },
  { name: 'SSC Jobs', icon: Building2, href: '/category/ssc', categoryFilter: 'ssc' },
  { name: 'UPSC Jobs', icon: Landmark, href: '/category/upsc', categoryFilter: 'upsc' },
  { name: 'Banking Jobs', icon: Landmark, href: '/category/banking', categoryFilter: 'banking' },
  { name: 'Defence Jobs', icon: ShieldCheck, href: '/category/defence', categoryFilter: 'defence' },
  { name: 'Teaching Jobs', icon: School, href: '/category/teaching', categoryFilter: 'teaching' },
  { name: 'Medical Jobs', icon: Stethoscope, href: '/category/medical', categoryFilter: 'medical' },
  { name: 'Agriculture Jobs', icon: Leaf, href: '/category/agriculture', categoryFilter: 'agriculture' },
  { name: 'Engineering Jobs', icon: HardHat, href: '/category/engineering', categoryFilter: 'engineering' },
];

const categories = [
  { name: 'Jobs', icon: Briefcase, href: '/jobs', key: 'jobs' as const },
  { name: 'Results', icon: Award, href: '/results', key: 'results' as const },
  { name: 'Admit Cards', icon: Ticket, href: '/admit-cards', key: 'admit_cards' as const },
  { name: 'Syllabus', icon: BookCopy, href: '/syllabus', key: 'syllabus' as const },
  { name: 'Answer Key', icon: KeySquare, href: '/answer-keys', key: 'answer_keys' as const },
  { name: 'Scholarships', icon: GraduationCap, href: '/scholarships', key: 'scholarships' as const },
];

export function JobCategories({ initialCounts = {}, initialJobs = [] }: JobCategoriesProps) {
  const animatedWords = useMemo(
    () => [
      { text: 'Jobs', href: '/jobs' },
      { text: 'Results', href: '/results' },
      { text: 'Admit Cards', href: '/admit-cards' },
      { text: 'Syllabus', href: '/syllabus' },
      { text: 'Scholarships', href: '/scholarships' },
      { text: 'Answer Keys', href: '/answer-keys' },
    ],
    []
  );

  const animatedWordsWithLoop = useMemo(() => [...animatedWords, animatedWords[0]], [animatedWords]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (currentIndex >= animatedWords.length) {
      const t1 = setTimeout(() => {
        setIsJumping(true);
        setCurrentIndex(0);
        const t2 = setTimeout(() => {
          setIsJumping(false);
        }, 50);
        return () => clearTimeout(t2);
      }, 500);
      return () => clearTimeout(t1);
    }
  }, [currentIndex, animatedWords.length]);

  const departmentCounts = useMemo(() => {
    return departments.reduce((acc, dept) => {
      acc[dept.categoryFilter] = initialJobs.filter((job: any) => {
        const cat = (job.category || '').toLowerCase();
        const cats = Array.isArray(job.categories)
          ? job.categories.map((c: string) => c.toLowerCase())
          : [];
        return cat === dept.categoryFilter || cats.includes(dept.categoryFilter);
      }).length;
      return acc;
    }, {} as Record<string, number>);
  }, [initialJobs]);

  const translatePercent = (currentIndex * 100) / animatedWordsWithLoop.length;

  return (
    <section className="bg-slate-50 py-6 sm:py-14">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-4 sm:mb-8">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground flex items-center justify-center whitespace-nowrap">
            <span>Find Your&nbsp;</span>
            <span className="relative inline-block h-7 sm:h-10 w-36 sm:w-56 overflow-hidden align-middle text-left">
              <span
                className={`block ${isJumping ? '' : 'transition-transform duration-500 ease-in-out'}`}
                style={{ transform: `translateY(-${translatePercent}%)` }}
              >
                {animatedWordsWithLoop.map((item, index) => (
                  <Link
                    href={item.href}
                    key={`${item.text}-${index}`}
                    className="h-7 sm:h-10 text-primary flex items-center justify-start hover:underline whitespace-nowrap"
                  >
                    {item.text}
                  </Link>
                ))}
              </span>
            </span>
          </h2>
          <p className="mt-1 sm:mt-2 text-xs sm:text-base text-muted-foreground">
            यहां से श्रेणी और विभाग के अनुसार नौकरियां खोजें
          </p>
        </div>

        <Tabs defaultValue="category" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 p-1 h-auto rounded-xl ring-1 ring-black/5">
            <TabsTrigger
              value="category"
              className="py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg data-[state=active]:ring-2 data-[state=active]:ring-foreground data-[state=active]:shadow-md"
            >
              By Category
            </TabsTrigger>
            <TabsTrigger
              value="department"
              className="py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg data-[state=active]:ring-2 data-[state=active]:ring-foreground data-[state=active]:shadow-md"
            >
              By Department
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="category"
            className="mt-3 sm:mt-6 data-[state=active]:animate-in data-[state=active]:fade-in-95 duration-300"
          >
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
              {categories.map((item) => (
                <CategoryCard key={item.name} item={item} count={initialCounts[item.key] || 0} />
              ))}
            </div>
          </TabsContent>

          <TabsContent
            value="department"
            className="mt-3 sm:mt-6 data-[state=active]:animate-in data-[state=active]:fade-in-95 duration-300"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
              {departments.map((item) => (
                <CategoryCard
                  key={item.name}
                  item={item}
                  count={departmentCounts[item.categoryFilter] || 0}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
