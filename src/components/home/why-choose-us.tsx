'use client';
import { CheckCircle, Zap, User, Link2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    name: 'Verified Government Jobs',
    description: 'Every job listing is sourced directly from official government websites and notifications.',
    icon: CheckCircle,
  },
  {
    name: 'Fast Daily Updates',
    description: 'We update our portal multiple times a day to ensure you never miss an opportunity.',
    icon: Zap,
  },
  {
    name: 'Student Friendly Interface',
    description: 'Our clean, ad-free, and mobile-first design makes job searching easy and fast.',
    icon: User,
  },
  {
    name: 'Direct Official Links',
    description: 'Apply directly on government portals. We never use third-party or misleading links.',
    icon: Link2,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Choose True Jobs India?
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            We are committed to providing a trustworthy and efficient platform for every student.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.name}>
              <CardHeader className="items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.name}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
