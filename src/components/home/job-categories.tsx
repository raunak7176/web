'use client';

import Link from 'next/link';
import {
  Briefcase,
  FileText,
  Ticket,
  BookOpen,
  KeyRound,
  GraduationCap,
  BookMarked,
  BarChart3,
  Landmark,
  CalendarDays,
  Building,
  Users,
  Train,
  Shield,
  HeartPulse,
  Tractor,
  Wrench
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const categories = [
  { name: 'Jobs', icon: Briefcase, href: '/jobs', count: 234 },
  { name: 'Results', icon: FileText, href: '/results', count: 88 },
  { name: 'Admit Cards', icon: Ticket, href: '/admit-cards', count: 45 },
  { name: 'Syllabus', icon: BookOpen, href: '/syllabus', count: 120 },
  { name: 'Answer Key', icon: KeyRound, href: '/answer-keys', count: 76 },
  { name: 'Scholarships', icon: GraduationCap, href: '/scholarships', count: 32 },
  { name: 'Study Material', icon: BookMarked, href: '#', count: 0 },
  { name: 'Cut-off Marks', icon: BarChart3, href: '#', count: 0 },
  { name: 'Govt Yojana', icon: Landmark, href: '#', count: 0 },
  { name: 'Exam Calendar', icon: CalendarDays, href: '#', count: 0 },
];

const departments = [
  { name: 'Police Jobs', icon: Users, href: '/category/police' },
  { name: 'Railway Jobs', icon: Train, href: '/category/railway' },
  { name: 'SSC Jobs', icon: Building, href: '/category/ssc' },
  { name: 'UPSC Jobs', icon: Landmark, href: '/category/upsc' },
  { name: 'Banking Jobs', icon: Landmark, href: '/category/banking' },
  { name: 'Defence Jobs', icon: Shield, href: '/category/defence' },
  { name: 'Teaching Jobs', icon: BookOpen, href: '/category/teaching' },
  { name: 'Medical Jobs', icon: HeartPulse, href: '/category/medical' },
  { name: 'Agriculture Jobs', icon: Tractor, href: '/category/agriculture' },
  { name: 'Engineering Jobs', icon: Wrench, href: '/category/engineering' },
];

const Section = ({ title, items, emoji, gridClass }: { title: string, items: any[], emoji: string, gridClass?: string }) => (
  <div>
    <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
      {emoji} {title}
    </h2>
    <div className={`grid grid-cols-2 md:grid-cols-5 gap-4 ${gridClass}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.name}
            href={item.href}
            className="group block rounded-lg border bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-secondary/10 hover:shadow-md"
            style={{ borderRadius: '8px' }}
          >
            <div className="flex flex-col items-center justify-center gap-2">
              <Icon className="h-8 w-8 text-primary transition-colors group-hover:text-secondary" />
              <h3 className="text-sm font-semibold text-foreground">{item.name}</h3>
              {item.count > 0 && (
                <Badge variant="secondary" className="transition-colors group-hover:bg-secondary/80">
                  {item.count}
                </Badge>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  </div>
);


export function JobCategories() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <Section title="Browse by Category" emoji="📂" items={categories} />
        <Section title="Browse by Department" emoji="🏢" items={departments} />
      </div>
    </section>
  );
}
