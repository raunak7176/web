'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Briefcase, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from './theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, AnswerKey, Syllabus, OtherExam } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

const navLinks = [
  { label: 'Latest Jobs', href: '/jobs', menuKey: 'jobs' as const },
  { label: 'Results', href: '/results', menuKey: 'results' as const },
  { label: 'Admit Card', href: '/admit-cards', menuKey: 'admitCards' as const },
  { label: 'Answer Keys', href: '/answer-keys', menuKey: 'answer-keys' as const },
  { label: 'Syllabus', href: '/syllabus', menuKey: 'syllabus' as const },
  { label: 'Other Exams', href: '/other-exams', menuKey: 'otherExams' as const },
  { label: 'Contact', href: '/contact' },
];



const toDate = (date: any): Date => {
  if (!date) return new Date(0);
  if (date.seconds) return new Date(date.seconds * 1000);
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch (e) {
    return new Date(0);
  }
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const db = useFirestore();

  const { data: rawJobs, isLoading: jobsLoading } = useCollection<JobPosting>(useMemoFirebase(() => db ? query(collection(db, 'jobs'), limit(10)) : null, [db]));
  const jobs = useMemo(() => rawJobs?.sort((a,b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime()), [rawJobs]);

  const { data: rawResults, isLoading: resultsLoading } = useCollection<JobResult>(useMemoFirebase(() => db ? query(collection(db, 'results'), limit(10)) : null, [db]));
  const results = useMemo(() => rawResults?.sort((a,b) => toDate(b.resultDate).getTime() - toDate(a.resultDate).getTime()), [rawResults]);

  const { data: rawAdmitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(useMemoFirebase(() => db ? query(collection(db, 'admit_cards'), limit(10)) : null, [db]));
  const admitCards = useMemo(() => rawAdmitCards?.sort((a,b) => toDate(b.releaseDate).getTime() - toDate(a.releaseDate).getTime()), [rawAdmitCards]);

  const { data: rawAnswerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(useMemoFirebase(() => db ? query(collection(db, 'answer-keys'), limit(10)) : null, [db]));
  const answerKeys = useMemo(() => rawAnswerKeys?.sort((a,b) => toDate(b.releaseDate).getTime() - toDate(a.releaseDate).getTime()), [rawAnswerKeys]);

  const { data: rawSyllabus, isLoading: syllabusLoading } = useCollection<Syllabus>(useMemoFirebase(() => db ? query(collection(db, 'syllabus'), limit(10)) : null, [db]));
  const syllabus = useMemo(() => rawSyllabus?.sort((a,b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime()), [rawSyllabus]);

  const { data: rawOtherExams, isLoading: otherExamsLoading } = useCollection<OtherExam>(useMemoFirebase(() => db ? query(collection(db, 'other_exams'), limit(10)) : null, [db]));
  const otherExams = useMemo(() => rawOtherExams?.sort((a,b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime()), [rawOtherExams]);

  const menuData = {
    jobs: { title: 'Recent Jobs', items: jobs, isLoading: jobsLoading, viewAllLink: '/jobs' },
    results: { title: 'Recent Results', items: results, isLoading: resultsLoading, viewAllLink: '/results' },
    admitCards: { title: 'Recent Admit Cards', items: admitCards, isLoading: admitCardsLoading, viewAllLink: '/admit-cards' },
    'answer-keys': { title: 'Recent Answer Keys', items: answerKeys, isLoading: answerKeysLoading, viewAllLink: '/answer-keys' },
    syllabus: { title: 'Recent Syllabus', items: syllabus, isLoading: syllabusLoading, viewAllLink: '/syllabus' },
    otherExams: { title: 'Recent Exams & Scholarships', items: otherExams, isLoading: otherExamsLoading, viewAllLink: '/other-exams' },
  };

  const getLinkUrl = (item: any, category: string): { href: string; isExternal: boolean } => {
    switch (category) {
<<<<<<< HEAD
      case 'jobs': return { href: `/jobs/${item.id}`, isExternal: false };
      case 'results': return { href: `/results/${item.id}`, isExternal: false };
      case 'admitCards': return { href: `/admit-cards/${item.id}`, isExternal: false };
      case 'answer-keys': return { href: `/answer-keys/${item.id}`, isExternal: false };
      case 'syllabus': return { href: `/syllabus/${item.id}`, isExternal: false };
      case 'otherExams': return { href: item.detailsUrl || `/other-exams#${item.id}`, isExternal: !!item.detailsUrl };
      default: return { href: '#', isExternal: false };
=======
      case 'jobs':
        return { href: `/jobs/${item.slug || item.id}`, isExternal: false };
      case 'results':
        return { href: `/results/${item.slug || item.id}`, isExternal: false };
      case 'admitCards':
        return { href: `/admit-cards/${item.slug || item.id}`, isExternal: false };
      case 'answer-keys':
        return { href: `/answer-keys/${item.slug || item.id}`, isExternal: false };
      case 'syllabus':
        return { href: `/syllabus/${item.slug || item.id}`, isExternal: false };
      case 'otherExams':
        return { href: item.detailsUrl || `/other-exams#${item.slug || item.id}`, isExternal: !!item.detailsUrl };
      default:
        return { href: '#', isExternal: false };
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
    }
  };

  return (
<<<<<<< HEAD
    <header className="sticky top-0 z-40 w-full border-b bg-primary text-primary-foreground shadow-md">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <TrueJobsLogo className="h-6 w-6 sm:h-8 sm:w-8" />
          <span className="text-lg sm:text-2xl font-bold tracking-tight">
=======
    <header className="sticky top-0 z-40 w-full border-b bg-primary text-primary-foreground">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border bg-white shadow-sm transition-all duration-300 hover:scale-110 hover:shadow-md">
            <Image src="/logo.jpeg" alt="True Jobs India Logo" fill sizes="40px" className="object-cover" priority />
          </div>
          <span className="text-xl sm:text-2xl font-bold tracking-tight">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
            <span style={{ color: '#FF9933' }}>True</span>{' '}
            <span style={{ color: '#FFFFFF' }}>Jobs</span>{' '}
            <span style={{ color: '#138808' }}>India</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            if (link.menuKey && menuData[link.menuKey as keyof typeof menuData]) {
              const menu = menuData[link.menuKey as keyof typeof menuData];
              return (
                <DropdownMenu
                  key={link.href}
                  open={openMenu === link.menuKey}
                  onOpenChange={(isOpen) => { if (!isOpen) setOpenMenu(null); }}
                >
                  <div onMouseLeave={() => setOpenMenu(null)}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={cn(
<<<<<<< HEAD
                          'rounded-md px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold transition-colors hover:bg-white/10',
=======
                          'rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 hover:underline underline-offset-4',
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                          isActive
                            ? 'bg-white/10 text-white underline'
                            : 'text-primary-foreground/80 hover:text-white',
                          'data-[state=open]:bg-white/10 data-[state=open]:text-white'
                        )}
                        onMouseEnter={() => setOpenMenu(link.menuKey!)}
                        onClick={() => router.push(link.href)}
                      >
                        {link.label}
                        <ChevronDown className="ml-1 h-3 w-3 xl:h-4 xl:w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-80"
                      onMouseEnter={() => setOpenMenu(link.menuKey!)}
                    >
                      <DropdownMenuLabel>{menu.title}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <div className="max-h-[32rem] overflow-y-auto">
                        {menu.isLoading ? (
                          Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="p-2">
                              <Skeleton className="h-5 w-full" />
                            </div>
                          ))
                        ) : (
                          menu.items?.map((item) => {
                             const { href, isExternal } = getLinkUrl(item, link.menuKey!);
                             return (
                              <DropdownMenuItem key={item.id} asChild>
                                <Link href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noopener noreferrer' : undefined} className="cursor-pointer">
                                  <span className="truncate">{item.title}</span>
                                </Link>
                              </DropdownMenuItem>
                             )
                          })
                        )}
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href={menu.viewAllLink} className="cursor-pointer font-bold text-primary">
                          View All {link.label}
                          <ArrowRight className="ml-auto h-4 w-4" />
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </div>
                </DropdownMenu>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
<<<<<<< HEAD
                  'rounded-md px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold transition-colors hover:bg-white/10',
=======
                  'rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 hover:underline underline-offset-4',
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                  isActive
                    ? 'bg-white/10 text-white underline'
                    : 'text-primary-foreground/80 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-white/10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-[280px] sm:max-w-sm">
              <div className="p-4 h-full flex flex-col">
                <div className="mb-8 flex items-center justify-between">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsOpen(false)}
                  >
<<<<<<< HEAD
                    <TrueJobsLogo className="h-7 w-7 text-primary" />
                    <span className="text-xl font-bold">
=======
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-border bg-white shadow-sm transition-all duration-300 hover:scale-110 hover:shadow-md">
                      <Image src="/logo.jpeg" alt="True Jobs India Logo" fill sizes="32px" className="object-cover" priority />
                    </div>
                    <span className="text-lg sm:text-xl font-bold">
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                       <span style={{ color: '#FF9933' }}>True</span>{' '}
                       <span style={{ color: 'hsl(var(--foreground))' }}>Jobs</span>{' '}
                       <span style={{ color: '#138808' }}>India</span>
                    </span>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close Menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-1 overflow-y-auto">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'rounded-lg px-4 py-3 text-base font-bold transition-all',
                        pathname === link.href
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground/80 hover:bg-muted active:scale-95'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
