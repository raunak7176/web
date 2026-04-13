'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, doc, query, limit, getDocs } from 'firebase/firestore'
import type { JobPosting } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState, useMemo } from 'react'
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

  const { data: rawJob, isLoading } = useDoc<JobPosting>(jobRef)

  const job = useMemo(() => {
    if (!rawJob) return null;

    // Deep copy to avoid mutating the original data from the hook
    const normalizedJob: JobPosting = JSON.parse(JSON.stringify(rawJob));

    // --- Normalize Description ---
    if ((rawJob as any).metaDescription && !rawJob.description) {
      normalizedJob.description = (rawJob as any).metaDescription;
    }

    // --- Normalize Eligibility ---
    if (!normalizedJob.eligibility) {
      normalizedJob.eligibility = { qualification: '' }; 
    }
    const legacyMinAge = (rawJob as any).minAge;
    const legacyMaxAge = (rawJob as any).maxAge;
    const legacyQualification = (rawJob as any).minQualification;
    const legacyExtra = (rawJob as any).additionalEligibility;

    if (legacyMinAge && !normalizedJob.eligibility.minAge) {
      normalizedJob.eligibility.minAge = parseInt(legacyMinAge, 10);
    }
    if (legacyMaxAge && !normalizedJob.eligibility.maxAge) {
      normalizedJob.eligibility.maxAge = parseInt(legacyMaxAge, 10);
    }
    if (legacyQualification && !normalizedJob.eligibility.qualification) {
      normalizedJob.eligibility.qualification = legacyQualification;
    }
    if (legacyExtra && !normalizedJob.eligibility.extra) {
      normalizedJob.eligibility.extra = legacyExtra;
    }

    // --- Normalize Vacancy ---
    if (!normalizedJob.vacancy) {
        normalizedJob.vacancy = {};
    }
    const legacyTotalPosts = (rawJob as any).totalPosts;
    const legacyVacancyDetails = (rawJob as any).vacancyDetails;

    if (legacyTotalPosts && !normalizedJob.vacancy.total) {
        normalizedJob.vacancy.total = parseInt(legacyTotalPosts, 10);
    }
    if (legacyVacancyDetails && Array.isArray(legacyVacancyDetails) && (!normalizedJob.vacancy.posts || normalizedJob.vacancy.posts.length === 0)) {
        normalizedJob.vacancy.posts = legacyVacancyDetails.map((v: any) => ({
            name: v.postName?.trim() || 'N/A',
            count: parseInt(v.total, 10) || 0,
        }));
    }
    
    // --- Normalize Application Fee ---
    const legacyApplicationFees = (rawJob as any).applicationFees;
    if (legacyApplicationFees && Array.isArray(legacyApplicationFees) && !rawJob.applicationFee) {
        normalizedJob.applicationFee = legacyApplicationFees.map((fee: any) => ({
            category: fee.category?.trim() || 'N/A',
            fee: isNaN(Number(fee.amount)) ? fee.amount : Number(fee.amount),
        }));
    }

    // --- Normalize Documents ---
    const legacyDocumentDetails = (rawJob as any).documentDetails;
    if (legacyDocumentDetails && Array.isArray(legacyDocumentDetails) && !rawJob.documents) {
        normalizedJob.documents = legacyDocumentDetails.map((doc: any) => ({
            name: doc.title?.trim() || 'N/A',
            desc: doc.description || '',
        }));
    }

    // --- Normalize How to Apply ---
    const legacySteps = (rawJob as any).steps;
    if (legacySteps && Array.isArray(legacySteps) && !rawJob.howToApply) {
        normalizedJob.howToApply = legacySteps;
    }

    return normalizedJob;
  }, [rawJob]);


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
            <div className="space-y-8 lg:col-span-2">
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
