import { Metadata } from 'next';
import { getJobBySlug, getRelatedJobs } from '@/lib/db';
import { JobPosting } from '@/lib/types';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';

import { JobHeader } from '@/components/job-details/job-header';
import { JobDetailsGrid } from '@/components/job-details/job-details-grid';
import { JobSummaryCard } from '@/components/job-details/job-summary-card';
import { JobDescriptionCard } from '@/components/job-details/job-description-card';
import { ImportantDatesCard } from '@/components/job-details/important-dates-card';
import { EligibilityCard } from '@/components/job-details/eligibility-card';
import { ApplicationFeeCard } from '@/components/job-details/application-fee-card';
import { VacancyDetailsCard } from '@/components/job-details/vacancy-details-card';
import { SelectionProcessCard } from '@/components/job-details/selection-process-card';
import { HowToApplyCard } from '@/components/job-details/how-to-apply-card';
import { ImportantLinksCard } from '@/components/job-details/important-links-card';
import { JobSidebar } from '@/components/job-details/job-sidebar';
import { FaqCard } from '@/components/job-details/faq-card';
import { DocumentsCard } from '@/components/job-details/documents-card';

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * Normalizes job data from various formats to the current JobPosting type.
 * Correctly handles the arrays (dates, fees, vacancies, links) from Firestore.
 */
function normalizeJobData(rawJob: any): JobPosting {
  if (!rawJob) return null as any;

  const job: JobPosting = { ...rawJob };

  // Description normalization
  if (rawJob.metaDescription && !job.description) {
    job.description = rawJob.metaDescription;
  }

  // Eligibility normalization
  if (!job.eligibility) job.eligibility = { qualification: '' };
  if (rawJob.minAge && !job.eligibility.minAge) job.eligibility.minAge = parseInt(rawJob.minAge, 10);
  if (rawJob.maxAge && !job.eligibility.maxAge) job.eligibility.maxAge = parseInt(rawJob.maxAge, 10);
  if (rawJob.minQualification && !job.eligibility.qualification) job.eligibility.qualification = rawJob.minQualification;
  if (rawJob.additionalEligibility && !job.eligibility.extra) job.eligibility.extra = rawJob.additionalEligibility;

  // Vacancy normalization
  if (rawJob.vacancies && Array.isArray(rawJob.vacancies)) {
    job.vacancy = {
      ...job.vacancy,
      posts: rawJob.vacancies.map((v: any) => ({
        name: v.postName?.trim() || 'N/A',
        count: isNaN(parseInt(v.total, 10)) ? v.total : parseInt(v.total, 10),
        eligibility: v.eligibility || '',
      })),
    };
    
    const total = rawJob.vacancies.reduce((acc: number, v: any) => {
      const count = parseInt(v.total, 10);
      return isNaN(count) ? acc : acc + count;
    }, 0);
    
    if (total > 0 && !job.vacancy.total) {
      job.vacancy.total = total;
    }
  } else if (rawJob.vacancyDetails && Array.isArray(rawJob.vacancyDetails) && (!job.vacancy?.posts || job.vacancy.posts.length === 0)) {
    if (!job.vacancy) job.vacancy = {};
    job.vacancy.posts = rawJob.vacancyDetails.map((v: any) => ({
      name: v.postName?.trim() || 'N/A',
      count: parseInt(v.total, 10) || 0,
    }));
  }

  // Important Dates normalization
  if (rawJob.dates && Array.isArray(rawJob.dates)) {
    job.importantDates = rawJob.dates.map((d: any) => ({
      title: d.title?.trim() || 'N/A',
      date: d.value || '',
    }));
  }

  // Application Fee normalization
  if (rawJob.fees && Array.isArray(rawJob.fees)) {
    job.applicationFee = rawJob.fees.map((f: any) => ({
      category: f.category?.trim() || 'N/A',
      fee: f.amount !== undefined ? f.amount : 0,
    }));
  } else if (rawJob.applicationFees && Array.isArray(rawJob.applicationFees) && !job.applicationFee) {
    job.applicationFee = rawJob.applicationFees.map((fee: any) => ({
      category: fee.category?.trim() || 'N/A',
      fee: isNaN(Number(fee.amount)) ? fee.amount : Number(fee.amount),
    }));
  }

  // Important Links normalization
  if (rawJob.links && Array.isArray(rawJob.links)) {
    job.importantLinks = rawJob.links;
  }

  // Documents normalization
  if (rawJob.documentDetails && Array.isArray(rawJob.documentDetails) && !job.documents) {
    job.documents = rawJob.documentDetails.map((doc: any) => ({
      name: doc.title?.trim() || 'N/A',
      desc: doc.description || '',
    }));
  }

  // How to Apply normalization
  if (rawJob.steps && Array.isArray(rawJob.steps) && !job.howToApply) {
    job.howToApply = rawJob.steps;
  }

  return job;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rawJob = await getJobBySlug(slug);
  
  if (!rawJob) {
    return {
      title: 'Job Not Found',
    };
  }

  const job = normalizeJobData(rawJob);
  const title = `${(job as any).metaTitle || job.title} | True Jobs India`;
  const description = (job as any).metaDesc || job.description || `Apply for ${job.title} by ${job.authority}. Check eligibility, dates, fee, and how to apply.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const rawJob = await getJobBySlug(slug);

  if (!rawJob) {
    notFound();
  }

  const job = normalizeJobData(rawJob);
  const relatedJobs = await getRelatedJobs(job.category, job.id);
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
              {job.importantDates && job.importantDates.length > 0 && <ImportantDatesCard job={job} />}
              {job.applicationFee && job.applicationFee.length > 0 && <ApplicationFeeCard job={job} />}
              {job.eligibility && <EligibilityCard job={job} />}
              {job.vacancy?.posts && job.vacancy.posts.length > 0 && <VacancyDetailsCard job={job} />}
              {job.documents && job.documents.length > 0 && <DocumentsCard job={job} />}
              {job.selectionProcess && job.selectionProcess.length > 0 && <SelectionProcessCard job={job} />}
              {job.howToApply && job.howToApply.length > 0 && <HowToApplyCard job={job} />}
              {job.importantLinks && job.importantLinks.length > 0 && <ImportantLinksCard job={job} />}
              <FaqCard />
            </div>

            {/* Sidebar */}
            <JobSidebar job={job} relatedJobs={relatedJobs as any} />
          </JobDetailsGrid>
        </div>

        <div className="mt-12 text-center text-xs text-muted-foreground">
          <p>Disclaimer: Please verify all details on the official job notification before applying.</p>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/80 backdrop-blur-sm border-t">
        <Button asChild size="lg" className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <a href={applyLink} target="_blank" rel="noopener noreferrer">
            Apply Now
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </main>
  );
}
