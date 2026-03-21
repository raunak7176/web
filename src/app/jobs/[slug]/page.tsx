'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, doc, query, limit, getDocs } from 'firebase/firestore'
import type { JobPosting } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, ExternalLink } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

import { JobHeader } from '@/components/job-details/job-header'
import { JobDetailsGrid } from '@/components/job-details/job-details-grid'
import { JobSummaryCard } from '@/components/job-details/job-summary-card'
import { JobDescriptionCard } from '@/components/job-details/job-description-card'
import { ImportantDatesCard } from '@/components/job-details/important-dates-card'
import { EligibilityCard } from '@/components/job-details/eligibility-card'
import { ApplicationFeeCard } from '@/components/job-details/application-fee-card'
import { VacancyDetailsCard } from '@/components/job-details/vacancy-details-card'
import { SelectionProcessCard } from '@/components/job-details/selection-process-card'
import { HowToApplyCard } from '@/components/job-details/how-to-apply-card'
import { ImportantLinksCard } from '@/components/job-details/important-links-card'
import { JobSidebar } from '@/components/job-details/job-sidebar'
import { FaqCard } from '@/components/job-details/faq-card'
import { DocumentsCard } from '@/components/job-details/documents-card'

const PageSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <Skeleton className="h-10 w-48 mb-6" />
    <Skeleton className="h-64 w-full rounded-2xl" />

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
      <div className="lg:col-span-2 space-y-8">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
      </div>
      <div className="lg:col-span-1 space-y-8">
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    </div>
  </div>
);

export default function JobDetailPage() {
  const params = useParams()
  const db = useFirestore()
  const [relatedJobs, setRelatedJobs] = useState<JobPosting[]>([])

  const jobRef = useMemoFirebase(() => {
    if (!db || !params.slug) return null
    return doc(db, 'jobs', params.slug as string)
  }, [db, params.slug])

  const { data: job, isLoading } = useDoc<JobPosting>(jobRef)

  useEffect(() => {
    const fetchRelatedJobs = async () => {
      if (!db || !job) return;
      
      const q = query(
        collection(db, "jobs"),
        limit(3)
      );

      const querySnapshot = await getDocs(q);
      const jobs: JobPosting[] = [];
      querySnapshot.forEach((doc) => {
        if (doc.id !== job.id) {
          jobs.push({ id: doc.id, ...doc.data() } as JobPosting);
        }
      });
      setRelatedJobs(jobs);
    };

    if (job) {
      fetchRelatedJobs();
    }
  }, [db, job]);


  if (isLoading) {
    return <PageSkeleton />;
  }

  if (!job) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-destructive">Job Not Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">
          The job you are looking for does not exist or may have been moved.
        </p>
        <Button asChild className="mt-6">
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Jobs
          </Link>
        </Button>
      </div>
    )
  }

  const applyLink = job.importantLinks?.find(l => l.title.toLowerCase().includes('apply'))?.url || job.importantLinks?.[0]?.url || '#';

  return (
    <main className="bg-slate-50 min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 pb-24 lg:pb-0">
        <Button
          variant="ghost"
          asChild
          className="mb-4 -ml-4 text-muted-foreground hover:text-primary"
        >
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Jobs
          </Link>
        </Button>
        
        <JobHeader job={job} />

        <div className="mt-8">
            <JobDetailsGrid>
            {/* Main Content */}
            <div className="space-y-8">
                <pre className="text-xs bg-black text-white p-3 rounded-lg overflow-x-auto">
                  {JSON.stringify(job, null, 2)}
                </pre>
                <JobSummaryCard job={job} />
                {job.description && <JobDescriptionCard job={job} />}
                {job.importantDates?.length > 0 && <ImportantDatesCard job={job} />}
                {job.applicationFee && job.applicationFee.length > 0 && <ApplicationFeeCard job={job} />}
                {job.eligibility && <EligibilityCard job={job} />}
                {job.vacancy?.posts && job.vacancy.posts.length > 0 && <VacancyDetailsCard job={job} />}
                {job.documents && job.documents.length > 0 && <DocumentsCard job={job} />}
                {job.selectionProcess && job.selectionProcess.length > 0 && <SelectionProcessCard job={job} />}
                {job.howToApply && job.howToApply.length > 0 && <HowToApplyCard job={job} />}
                {job.importantLinks?.length > 0 && <ImportantLinksCard job={job} />}
                <FaqCard />
            </div>

            {/* Sidebar */}
            <JobSidebar job={job} relatedJobs={relatedJobs} />
            </JobDetailsGrid>
        </div>

        <div className="mt-12 text-center text-xs text-muted-foreground">
          <p>Disclaimer: Please verify all details on the official job notification before applying.</p>
        </div>
      </div>
       <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/80 backdrop-blur-sm border-t">
          <Button asChild size="lg" className="w-full h-14 text-lg bg-gradient-to-r from-accent to-secondary text-white">
              <a href={applyLink} target="_blank" rel="noopener noreferrer">
                  Apply Now
                  <ExternalLink className="ml-2 h-4 w-4" />
              </a>
          </Button>
      </div>
    </main>
  )
}
