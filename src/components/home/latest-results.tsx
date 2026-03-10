'use client';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Building, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { JobResult } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface LatestResultsProps {
  results: JobResult[] | null;
  isLoading: boolean;
}

export function LatestResults({ results, isLoading }: LatestResultsProps) {
  if (isLoading) {
    return (
      <section id="latest-results" className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Latest Exam Results
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Check the latest results for various competitive exams.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="latest-results" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Exam Results
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Check the latest results for various competitive exams.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results && results.map((result) => (
            <Card
              key={result.id}
              className="flex flex-col justify-between"
            >
              <CardHeader>
                <Badge className="mb-2 w-fit bg-blue-100 text-blue-800">
                  Result Out
                </Badge>
                <CardTitle>{result.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-2 flex items-center text-sm text-muted-foreground">
                  <Building className="mr-2 h-4 w-4" />
                  <span>{result.examName}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>Released: {new Date(result.resultDate).toLocaleDateString('en-IN')}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white"
                  asChild
                >
                  <a href={result.detailsUrl} target="_blank" rel="noopener noreferrer">Check Result</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/results">
              View All Results <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
