'use client';
import { CheckCircle, Zap } from 'lucide-react';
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
];

export function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Choose True Jobs India?
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            A trustworthy and efficient platform for every student.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.name} className="text-center">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle>{feature.name}</CardTitle>
                <CardDescription className="mt-2 text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
