'use client';
import { Briefcase, Users, Building, Calendar } from 'lucide-react';
import { useCountUp } from '@/hooks/use-count-up';

const stats = [
  {
    name: 'Jobs Posted',
    value: 15000,
    icon: Briefcase,
    suffix: '+',
  },
  {
    name: 'Students',
    value: 50000,
    icon: Users,
    suffix: '+',
  },
  {
    name: 'Government Departments',
    value: 300,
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

function StatItem({ stat }: { stat: (typeof stats)[0] }) {
  const { count } = useCountUp(stat.value, 2000);
  const displayValue = stat.isStatic
    ? stat.displayValue
    : count.toLocaleString('en-IN');

  return (
    <div className="flex flex-col items-center text-center">
      <stat.icon className="h-10 w-10 text-primary" />
      <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {displayValue}
        {stat.suffix}
      </p>
      <p className="mt-1 text-base text-muted-foreground">{stat.name}</p>
    </div>
  );
}

export function WebsiteStats() {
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
