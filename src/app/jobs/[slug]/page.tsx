import { Metadata } from 'next';
import { getJobBySlug, getRelatedJobs } from '@/lib/db';
import {
  BASE_URL,
  buildBreadcrumbSchema,
  buildDetailMetadata,
  buildJobPostingSchema,
} from '@/lib/seo-schema';
import { JobPosting } from '@/lib/types';
import Link from 'next/link';
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Calendar,
  GraduationCap,
  CreditCard,
  BarChart3,
  FileCheck,
  Users,
  ListOrdered,
  CheckSquare,
  Link2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';

import { JobHeader } from '@/components/job-details/job-header';
import { JobDetailsGrid } from '@/components/job-details/job-details-grid';
import { JobSidebar } from '@/components/job-details/job-sidebar';
import { FaqCard } from '@/components/job-details/faq-card';
import { CountdownBanner } from '@/components/job-details/countdown-banner';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * Normalizes job data from various formats to the current JobPosting type.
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
  const rawQual = rawJob.minQualification || rawJob.minQual || rawJob.qualification || rawJob.education;
  if (rawQual && !job.eligibility.qualification) job.eligibility.qualification = rawQual;
  if (rawJob.additionalEligibility && !job.eligibility.extra) job.eligibility.extra = rawJob.additionalEligibility;
  if (rawJob.ageRelaxation && !job.eligibility.relaxation) job.eligibility.relaxation = rawJob.ageRelaxation;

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
  } else if (
    (rawJob.vacancyDetails || rawJob.postVacancies) &&
    Array.isArray(rawJob.vacancyDetails || rawJob.postVacancies) &&
    (!job.vacancy?.posts || job.vacancy.posts.length === 0)
  ) {
    const rawPosts = rawJob.vacancyDetails || rawJob.postVacancies;
    if (!job.vacancy) job.vacancy = {};
    job.vacancy.posts = rawPosts.map((v: any) => ({
      name: v.postName?.trim() || 'N/A',
      count: v.total || 0,
      eligibility: v.eligibility || '',
    }));
  }

  // Handle case where vacancy might be a string (summary)
  if (typeof rawJob.vacancy === 'string' && !job.vacancy?.total) {
    const match = rawJob.vacancy.match(/(\d+)/);
    if (match) {
      if (!job.vacancy) job.vacancy = {};
      job.vacancy.total = parseInt(match[1], 10);
    }
  }

  // Last resort: check vacancyTotal / totalVacancy field
  if ((rawJob.vacancyTotal || rawJob.totalVacancy) && !job.vacancy?.total) {
    if (!job.vacancy) job.vacancy = {};
    const val = rawJob.vacancyTotal || rawJob.totalVacancy;
    job.vacancy.total = isNaN(parseInt(val, 10)) ? val : parseInt(val, 10);
  }

  // Convert DD-MM-YYYY or DD/MM/YYYY to YYYY-MM-DD so all components parse it correctly
  const toIsoDate = (val: any) => {
    if (typeof val !== 'string') return val;
    const match = val.trim().match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (!match) return val;
    return `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`;
  };

  if (job.lastDate) job.lastDate = toIsoDate(job.lastDate);
  if (job.startDate) job.startDate = toIsoDate(job.startDate);
  if (job.examDate) job.examDate = toIsoDate(job.examDate);

  // Important Dates normalization
  if (rawJob.dates && Array.isArray(rawJob.dates)) {
    job.importantDates = rawJob.dates.map((d: any) => ({
      title: d.title?.trim() || 'N/A',
      date: toIsoDate(d.value || ''),
    }));
    (job as any).dates = rawJob.dates.map((d: any) => ({
      ...d,
      value: toIsoDate(d.value || ''),
    }));
  } else if (Array.isArray(job.importantDates)) {
    job.importantDates = job.importantDates.map((d: any) => ({
      ...d,
      date: toIsoDate(d.date || ''),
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
  if ((rawJob.documentDetails || rawJob.docs) && Array.isArray(rawJob.documentDetails || rawJob.docs) && !job.documents) {
    const rawDocs = rawJob.documentDetails || rawJob.docs;
    job.documents = rawDocs.map((doc: any) => ({
      name: doc.title?.trim() || doc.name?.trim() || 'N/A',
      desc: doc.description || doc.desc || '',
    }));
  }

  // How to Apply normalization
  if ((rawJob.steps || rawJob.applySteps) && Array.isArray(rawJob.steps || rawJob.applySteps) && !job.howToApply) {
    const rawSteps = rawJob.steps || rawJob.applySteps;
    job.howToApply = rawSteps.map((s: any) => (typeof s === 'string' ? s : s.desc || s.title || ''));
  }

  // Selection Process normalization
  if (rawJob.selectionProcess && Array.isArray(rawJob.selectionProcess) && !job.selectionProcess) {
    job.selectionProcess = rawJob.selectionProcess.map((s: any) => (typeof s === 'string' ? s : s.desc || s.title || ''));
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

  const job = rawJob as any;
  const totalVacancy = job.total_vacancy || job.vacancyTotal || job.totalVacancy || job.vacancy?.total || 'various';
  const lastDate =
    job.last_date ||
    job.lastDate ||
    job.dates?.find((d: any) => d.title.toLowerCase().includes('last'))?.value ||
    'soon';
  const defaultDescription = `${job.organization || job.authority || 'Department'} ne ${totalVacancy} vacancies nikali hain. Last date: ${lastDate}. Abhi apply karo.`;

  return buildDetailMetadata(job, {
    route: 'jobs',
    slug,
    defaultDescription,
  });
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const rawJob = await getJobBySlug(slug);

  if (!rawJob) {
    notFound();
  }

  const job = normalizeJobData(rawJob) as any;
  const relatedJobs = await getRelatedJobs(job.category, job.id);

  // Extract Last Date for logic
  const lastDateItem = job?.importantDates?.find(
    (d: any) => d.title.toLowerCase().includes('last') || d.title.toLowerCase().includes('end')
  );
  const lastDate = lastDateItem?.date || job?.lastDate;

  const applyLink =
    job.importantLinks?.find((l: any) => l.title.toLowerCase().includes('apply'))?.url ||
    job.importantLinks?.[0]?.url ||
    '#';

  const parseFlexibleDate = (dateStr?: string): Date | null => {
    if (!dateStr) return null;
    const trimmed = dateStr.trim();
    const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const d = new Date(
        parseInt(dmyMatch[3], 10),
        parseInt(dmyMatch[2], 10) - 1,
        parseInt(dmyMatch[1], 10)
      );
      if (!isNaN(d.getTime())) return d;
    }
    const parsed = new Date(trimmed);
    return isNaN(parsed.getTime()) ? null : parsed;
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Notified Soon';
    const date = parseFlexibleDate(dateStr);
    if (!date) return dateStr;
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const minAge = job?.eligibility?.minAge;
  const maxAge = job?.eligibility?.maxAge;
  const ageLimitStr = minAge && maxAge ? `${minAge}-${maxAge} Years` : job?.eligibility?.ageLimit || 'As per rules';

  const isNearExpiry = (dateStr?: string) => {
    const date = parseFlexibleDate(dateStr);
    if (!date) return false;
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 5;
  };

  const isNewJob = () => {
    if (!job?.createdAt) return false;
    const created = typeof job.createdAt === 'string' ? new Date(job.createdAt) : new Date(job.createdAt.seconds * 1000);
    if (isNaN(created.getTime())) return false;
    const now = new Date();
    const diffTime = now.getTime() - created.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  };

  // Construct Dates array
  const datesToDisplay =
    job?.importantDates && job.importantDates.length > 0
      ? job.importantDates
      : [
          { title: 'Application Start Date', date: job?.startDate },
          { title: 'Last Date', date: job?.lastDate },
          { title: 'Exam Date', date: job?.examDate },
          { title: 'Admit Card Date', date: job?.admitCardDate },
        ].filter((d: any) => d.date);

  // Construct Fee array
  const getFeeValue = (category: string) => {
    if (!job?.applicationFee) return 'N/A';
    const found = job.applicationFee.find((f: any) => f.category.toLowerCase() === category.toLowerCase());
    if (found) return typeof found.fee === 'number' ? `₹${found.fee}` : found.fee;
    return 'N/A';
  };

  const promptFeeRows = [
    { category: 'General', fee: getFeeValue('General') },
    { category: 'OBC', fee: getFeeValue('OBC') },
    { category: 'SC', fee: getFeeValue('SC') },
    { category: 'ST', fee: getFeeValue('ST') },
    { category: 'Female', fee: getFeeValue('Female') },
  ];

  const combinedFeeRows =
    job?.applicationFee && job.applicationFee.length > 0
      ? job.applicationFee.map((f: any) => ({
          category: f.category,
          fee: typeof f.fee === 'number' ? `₹${f.fee}` : f.fee,
        }))
      : promptFeeRows;

  const eligibilityRows = [
    { criteria: 'Minimum Age', details: job?.eligibility?.minAge ? `${job.eligibility.minAge} Years` : 'N/A' },
    { criteria: 'Maximum Age', details: job?.eligibility?.maxAge ? `${job.eligibility.maxAge} Years` : 'N/A' },
    { criteria: 'Age Relaxation', details: job?.eligibility?.relaxation || job?.eligibility?.extra || 'As per rules' },
    { criteria: 'Educational Qualification', details: job?.eligibility?.qualification || 'N/A' },
  ];

  const fallbackDocs = [
    { name: 'Photo & Signature', desc: 'Scanned copy in prescribed format' },
    { name: 'ID Proof', desc: 'Aadhaar Card, PAN Card, or Voter ID' },
    { name: 'Educational Certificates', desc: '10th, 12th, or Degree mark sheets' },
    { name: 'Caste/Domicile Certificate', desc: 'If applicable for reservation' },
  ];
  const docsToDisplay = job?.documents && job.documents.length > 0 ? job.documents : fallbackDocs;

  const fallbackHowToApply = [
    'Check the official website of the hiring organization using the direct link in the links table.',
    'Carefully fill out the registration/application form with your personal, educational, and work details.',
    'Upload mandatory documents (Photo, Sign, ID proof) in acceptable dimensions and file sizes.',
    'Submit the required application fee using standard online payment channels.',
    'Save or download the printout of your final application form.',
  ];
  const howToApplyToDisplay = job?.howToApply && job.howToApply.length > 0 ? job.howToApply : fallbackHowToApply;

  const fallbackSelectionProcess = [
    'Phase 1: Written Examination / Screening Test',
    'Phase 2: Skill Test / Interview (depending on post restrictions)',
    'Phase 3: Document Verification and Medical Examination',
  ];
  const selectionToDisplay =
    job?.selectionProcess && job.selectionProcess.length > 0 ? job.selectionProcess : fallbackSelectionProcess;

  const pageUrl = `${BASE_URL}/jobs/${slug}`;
  const jobSchema = buildJobPostingSchema(rawJob as Record<string, any>, pageUrl);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: BASE_URL },
    { name: 'Latest Jobs', url: `${BASE_URL}/jobs` },
    { name: job.title, url: pageUrl },
  ]);

  return (
    <main className="bg-slate-50 min-h-screen py-3 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-7xl mx-auto px-2.5 sm:px-4 pb-20 lg:pb-0">
        {/* Top Bar: Back + Badges inline on mobile */}
        <div className="flex items-center justify-between gap-2 mb-2.5 md:mb-5">
          <Button
            variant="ghost"
            asChild
            size="sm"
            className="-ml-2 h-8 px-2 text-xs md:text-sm text-muted-foreground hover:text-primary"
          >
            <Link href="/jobs">
              <ArrowLeft className="mr-1.5 h-3.5 w-3.5 md:h-4 md:w-4" />
              Back to All Jobs
            </Link>
          </Button>

          <div className="flex gap-1.5">
            {isNewJob() && (
              <span className="bg-green-600 text-white text-[10px] md:text-xs font-extrabold px-2.5 py-0.5 md:px-3.5 md:py-1 rounded-full shadow-sm uppercase tracking-wide">
                NEW
              </span>
            )}
            {isNearExpiry(lastDate) && (
              <span className="bg-red-600 text-white text-[10px] md:text-xs font-extrabold px-2.5 py-0.5 md:px-3.5 md:py-1 rounded-full shadow-sm animate-pulse uppercase tracking-wide">
                URGENT
              </span>
            )}
          </div>
        </div>

        {/* Optional Last Date Countdown */}
        {lastDate && (
          <div className="mb-3 md:mb-5">
            <CountdownBanner lastDateStr={lastDate} />
          </div>
        )}

        <JobHeader job={job} />

        {/* Quick Jump Navigation Bar (Super useful on Mobile) */}
        <div className="mt-3 md:mt-5 flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {datesToDisplay.length > 0 && (
            <a
              href="#important-dates"
              className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-sm hover:border-[#002147] hover:text-[#002147]"
            >
              Dates
            </a>
          )}
          <a
            href="#eligibility"
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-sm hover:border-[#002147] hover:text-[#002147]"
          >
            Eligibility
          </a>
          <a
            href="#application-fee"
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-sm hover:border-[#002147] hover:text-[#002147]"
          >
            Fee
          </a>
          <a
            href="#vacancy-details"
            className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-sm hover:border-[#002147] hover:text-[#002147]"
          >
            Vacancy
          </a>
          {job?.importantLinks && job.importantLinks.length > 0 && (
            <a
              href="#important-links"
              className="shrink-0 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm hover:bg-orange-600"
            >
              Apply Links
            </a>
          )}
        </div>

        <div className="mt-3 md:mt-6">
          <JobDetailsGrid>
            {/* Main Job Content Sections */}
            <div className="space-y-3 md:space-y-6 lg:col-span-2">
              {/* 🔝 TOP SECTION — JOB SUMMARY (Desktop/Tablet only to avoid mobile duplication) */}
              <div className="hidden md:block bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-[#002147] px-5 py-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-orange-400" />
                  <h3 className="text-base font-bold text-white">Job Summary</h3>
                </div>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <tbody>
                      {[
                        { label: 'Job Title', value: job?.title },
                        { label: 'Authority / Organization', value: job?.authority },
                        { label: 'Category', value: job?.category },
                        { label: 'State', value: job?.state || job?.location },
                        { label: 'Total Posts', value: job?.vacancy?.total || job?.vacancyTotal },
                        { label: 'Application Mode', value: job?.applicationMode || 'Online' },
                        { label: 'Last Date', value: formatDate(lastDate), isDestructive: true },
                        { label: 'Qualification', value: job?.eligibility?.qualification },
                        { label: 'Age Limit', value: ageLimitStr },
                      ].map((row, idx) => (
                        <tr key={idx} className="border-b border-slate-100 last:border-none">
                          <td className="py-2.5 font-medium text-slate-500 w-1/3">{row.label}</td>
                          <td
                            className={`py-2.5 font-bold ${
                              row.isDestructive ? 'text-red-600' : 'text-slate-800'
                            }`}
                          >
                            {row.value || 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Optional Rich Text Description */}
              {job.description && (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className="bg-slate-800 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-400" />
                    <h3 className="text-sm md:text-base font-bold text-white">Short Details</h3>
                  </div>
                  <div
                    className="p-3 md:p-5 text-slate-700 text-xs sm:text-sm leading-relaxed prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: job.description }}
                  />
                </div>
              )}

              {/* 📅 SECTION 1 — IMPORTANT DATES */}
              {datesToDisplay.length > 0 && (
                <div id="important-dates" className="scroll-mt-24 bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className="bg-[#002147] px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-400" />
                    <h3 className="text-sm md:text-base font-bold text-white">Important Dates</h3>
                  </div>
                  <div className="p-2.5 md:p-4 overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm border-collapse">
                      <tbody>
                        {datesToDisplay.map((item: any, idx: number) => {
                          const isLast = item.title.toLowerCase().includes('last') || item.title.toLowerCase().includes('end');
                          return (
                            <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                              <td className="py-2 md:py-2.5 px-2 md:px-3 text-slate-600 font-medium">{item.title}</td>
                              <td
                                className={`py-2 md:py-2.5 px-2 md:px-3 text-right md:text-left font-bold ${
                                  isLast ? 'text-red-600' : 'text-slate-900'
                                }`}
                              >
                                {formatDate(item.date)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 💰 SECTION 2 — APPLICATION FEE */}
              <div id="application-fee" className="scroll-mt-24 bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-[#002147] px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">Application Fee</h3>
                </div>
                <div className="p-2.5 md:p-4 overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <tbody>
                      {combinedFeeRows.map((row: any, idx: number) => (
                        <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                          <td className="py-2 md:py-2.5 px-2 md:px-3 font-medium text-slate-600">{row.category}</td>
                          <td className="py-2 md:py-2.5 px-2 md:px-3 text-right md:text-left text-slate-900 font-bold">
                            {row.fee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 🎓 SECTION 3 — ELIGIBILITY DETAILS (Stacked on Mobile, Table on Desktop) */}
              <div id="eligibility" className="scroll-mt-24 bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-[#002147] px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">Eligibility &amp; Age Limit</h3>
                </div>

                {/* Mobile Compact Stacked List */}
                <div className="divide-y divide-slate-100 p-3 md:hidden">
                  {eligibilityRows.map((row: any, idx: number) => (
                    <div key={idx} className="py-2 first:pt-0 last:pb-0">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        {row.criteria}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-slate-900 leading-relaxed">
                        {row.details}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block p-4 overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <tbody>
                      {eligibilityRows.map((row: any, idx: number) => (
                        <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                          <td className="py-2.5 px-3 font-medium text-slate-600 w-1/3">{row.criteria}</td>
                          <td className="py-2.5 px-3 text-slate-900 font-bold">{row.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 📊 SECTION 4 — VACANCY DETAILS */}
              {((job?.vacancy?.posts && job.vacancy.posts.length > 0) ||
                job?.vacancy?.total ||
                (job?.vacancy?.categoryWise && job.vacancy.categoryWise.length > 0) ||
                job?.vacancyTotal) && (
                <div id="vacancy-details" className="scroll-mt-24 bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className="bg-[#002147] px-3.5 py-2 md:px-5 md:py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-orange-400" />
                      <h3 className="text-sm md:text-base font-bold text-white">Vacancy Details</h3>
                    </div>
                    {job?.vacancy?.total && (
                      <span className="text-xs font-extrabold bg-orange-500 text-white px-2.5 py-0.5 rounded-full">
                        Total: {job.vacancy.total}
                      </span>
                    )}
                  </div>

                  <div className="p-2.5 md:p-4">
                    {job?.vacancy?.posts && job.vacancy.posts.length > 0 && (
                      <div className="overflow-x-auto rounded-lg border border-slate-100 mb-3 last:mb-0">
                        <table className="w-full text-xs sm:text-sm border-collapse">
                          <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                            <tr>
                              <th className="py-2 px-2.5 md:px-4 text-left font-bold">Post Name</th>
                              <th className="py-2 px-2.5 md:px-4 text-right font-bold w-24">Posts</th>
                            </tr>
                          </thead>
                          <tbody>
                            {job.vacancy.posts.map((post: any, idx: number) => (
                              <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                                <td className="py-2 md:py-2.5 px-2.5 md:px-4 text-slate-700 font-medium">{post.name}</td>
                                <td className="py-2 md:py-2.5 px-2.5 md:px-4 text-right text-slate-900 font-bold">
                                  {post.count}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {job?.vacancy?.categoryWise && job.vacancy.categoryWise.length > 0 && (
                      <div className="mt-3">
                        <h4 className="font-bold text-slate-700 text-xs sm:text-sm mb-1.5 px-1">
                          Category-wise Vacancy
                        </h4>
                        <div className="overflow-x-auto rounded-lg border border-slate-100">
                          <table className="w-full text-xs sm:text-sm border-collapse">
                            <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
                              <tr>
                                <th className="py-2 px-2.5 md:px-4 text-left font-bold">Category</th>
                                <th className="py-2 px-2.5 md:px-4 text-right font-bold w-24">Posts</th>
                              </tr>
                            </thead>
                            <tbody>
                              {job.vacancy.categoryWise.map((cat: any, idx: number) => (
                                <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                                  <td className="py-2 md:py-2.5 px-2.5 md:px-4 text-slate-700 font-medium">
                                    {cat.category}
                                  </td>
                                  <td className="py-2 md:py-2.5 px-2.5 md:px-4 text-right text-slate-900 font-bold">
                                    {cat.count}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 🔗 SECTION 5 — IMPORTANT LINKS (Moved higher for faster user access) */}
              {job?.importantLinks && job.importantLinks.length > 0 && (
                <div id="important-links" className="scroll-mt-24 bg-white rounded-xl shadow-sm border overflow-hidden">
                  <div className="bg-green-700 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-white" />
                    <h3 className="text-sm md:text-base font-bold text-white">Important Links</h3>
                  </div>
                  <div className="p-2.5 md:p-4 overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm border-collapse">
                      <tbody>
                        {job.importantLinks.map((link: any, idx: number) => (
                          <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                            <td className="py-2 md:py-2.5 px-2 md:px-3 font-bold text-slate-700">{link.title}</td>
                            <td className="py-2 md:py-2.5 px-2 md:px-3 text-right">
                              <Button
                                asChild
                                size="sm"
                                className="h-7 md:h-8 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-md shadow-sm px-3 md:px-4"
                              >
                                <a href={link.url} target="_blank" rel="noopener noreferrer">
                                  Click Here
                                </a>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 📄 SECTION 6 — DOCUMENTS REQUIRED (Stacked on Mobile) */}
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-slate-800 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">Required Documents</h3>
                </div>

                {/* Mobile Compact Stacked List */}
                <div className="divide-y divide-slate-100 p-3 md:hidden">
                  {docsToDisplay.map((doc: any, idx: number) => {
                    const name = typeof doc === 'string' ? doc : doc?.name || doc?.title || 'N/A';
                    const desc = typeof doc === 'string' ? '' : doc?.desc || doc?.description || '';
                    return (
                      <div key={idx} className="py-2 first:pt-0 last:pb-0">
                        <div className="text-xs font-bold text-slate-800">{name}</div>
                        {desc && <div className="mt-0.5 text-xs text-slate-600 leading-relaxed">{desc}</div>}
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block p-4 overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <tbody>
                      {docsToDisplay.map((doc: any, idx: number) => {
                        const name = typeof doc === 'string' ? doc : doc?.name || doc?.title || 'N/A';
                        const desc = typeof doc === 'string' ? '' : doc?.desc || doc?.description || '';
                        return (
                          <tr key={idx} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50">
                            <td className="py-2.5 px-3 font-medium text-slate-600 w-1/3">{name}</td>
                            <td className="py-2.5 px-3 text-slate-800 font-bold">{desc}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 👥 SECTION 7 — WHO CAN APPLY */}
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-slate-800 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">Who Can Apply</h3>
                </div>
                <div className="p-3 md:p-4 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {job?.whoCanApply ||
                    'All India candidates (both Male and Female) are eligible to apply for this recruitment. Please confirm state-specific domicile guidelines via official rules.'}
                </div>
              </div>

              {/* 🪜 SECTION 8 — HOW TO APPLY */}
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-slate-800 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <ListOrdered className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">How to Apply</h3>
                </div>
                <ol className="p-3 md:p-5 space-y-2 list-decimal list-inside text-xs sm:text-sm text-slate-700 font-medium">
                  {howToApplyToDisplay.map((step: any, idx: number) => {
                    const text = typeof step === 'string' ? step : step?.desc || step?.title || step?.step || '';
                    return text ? (
                      <li key={idx} className="leading-relaxed">
                        {text}
                      </li>
                    ) : null;
                  })}
                </ol>
              </div>

              {/* 🧠 SECTION 9 — SELECTION PROCESS */}
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="bg-slate-800 px-3.5 py-2 md:px-5 md:py-3 flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-orange-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">Selection Process</h3>
                </div>
                <ol className="p-3 md:p-5 space-y-2 list-decimal list-inside text-xs sm:text-sm text-slate-700 font-medium">
                  {selectionToDisplay.map((step: any, idx: number) => {
                    const text = typeof step === 'string' ? step : step?.desc || step?.title || step?.step || '';
                    return text ? (
                      <li key={idx} className="leading-relaxed">
                        {text}
                      </li>
                    ) : null;
                  })}
                </ol>
              </div>

              <FaqCard />
            </div>

            {/* Sidebar */}
            <JobSidebar job={job} relatedJobs={relatedJobs as any} />
          </JobDetailsGrid>
        </div>

        <div className="mt-8 text-center text-[11px] sm:text-xs text-muted-foreground">
          <p>Disclaimer: Please verify all details against the official job notification before submitting your application.</p>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="sticky bottom-0 z-10 lg:hidden p-2.5 bg-white/95 backdrop-blur-sm border-t shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <Button
          asChild
          size="default"
          className="w-full h-11 text-sm bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg shadow-md transition-all"
        >
          <a href={applyLink} target="_blank" rel="noopener noreferrer">
            Apply Now
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </main>
  );
}
