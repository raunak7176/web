'use client';
import { Briefcase, Users, Building, Calendar } from 'lucide-react';
import { useCountUp } from '@/hooks/use-count-up';

interface WebsiteStatsProps {
  jobsCount?: number;
  studentsCount?: number;
  departmentsCount?: number;
}

interface Stat {
  name: string;
  value: number;
  icon: React.ElementType;
  suffix: string;
  isStatic?: boolean;
  displayValue?: string;
}

function StatItem({ stat }: { stat: Stat }) {
  const { count } = useCountUp(stat.value, 2000);
  const displayValue = stat.isStatic
    ? stat.displayValue
    : count.toLocaleString('en-IN');
  const Icon = stat.icon;

  return (
    <div className="flex flex-col items-center text-center">
      <Icon className="h-10 w-10 text-primary" />
      <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {displayValue}
        {stat.suffix}
      </p>
      <p className="mt-1 text-base text-muted-foreground">{stat.name}</p>
    </div>
  );
}

export function WebsiteStats({
  jobsCount = 15000,
  studentsCount = 50000,
  departmentsCount = 300,
}: WebsiteStatsProps) {

  const stats: Stat[] = [
    {
      name: 'Jobs Posted',
      value: jobsCount,
      icon: Briefcase,
      suffix: '+',
    },
    {
      name: 'Students Helped',
      value: studentsCount,
      icon: Users,
      suffix: '+',
    },
    {
      name: 'Government Departments',
      value: departmentsCount,
      icon: Building,
      suffix: '+',
    },
    {
      name: 'Daily Updates',
      value: 1,
      icon: Calendar,
      suffix: '',
      isStatic: true,
      displayValue: 'Daily',
    },
  ];

  return (
    <section className="bg-primary/5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.name} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
