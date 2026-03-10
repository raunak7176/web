'use client';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, MapPin, GraduationCap, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { JobPosting } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface LatestJobsProps {
  jobs: JobPosting[] | null;
  isLoading: boolean;
  isJobNew: (date: string) => boolean;
}

export function LatestJobs({ jobs, isLoading, isJobNew }: LatestJobsProps) {
  if (isLoading) {
    return (
      <section id="latest-jobs" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Latest Government Jobs
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Explore the most recent job openings from various government departments.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-xl" />)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="latest-jobs" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Government Jobs
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Explore the most recent job openings from various government departments.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {jobs && jobs.map((job) => (
            <Card key={job.id} className="flex flex-col">
              <CardHeader>
                {isJobNew(job.postedDate) && (
                  <Badge className="mb-2 w-fit bg-primary/10 text-primary">
                    NEW
                  </Badge>
                )}
                <CardTitle className="line-clamp-2">{job.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Briefcase className="mr-2 h-4 w-4" /> {job.organization}
                </div>
                {job.qualification && <div className="flex items-center">
                  <GraduationCap className="mr-2 h-4 w-4" /> {job.qualification}
                </div>}
                <div className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4" /> {job.location}
                </div>
                <div className="flex items-center font-medium text-red-600">
                  <Calendar className="mr-2 h-4 w-4" /> Last Date: {new Date(job.applicationEndDate).toLocaleDateString('en-IN')}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/jobs/${job.id}`}>View Details</Link>
                </Button>
                <Button className="w-full bg-secondary hover:bg-secondary/90" asChild>
                  <a href={job.detailsUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/jobs">
              View All Jobs <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
