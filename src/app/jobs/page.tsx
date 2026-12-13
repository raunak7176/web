import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { JobPosting } from '@/lib/types';
import { JobsClient } from './jobs-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Latest Government Jobs 2026 | Sarkari Naukri Updates',
  description:
    'Browse latest government job vacancies across SSC, Railway, UPSC, Banking, Defence, Police, and State Government departments on True Jobs India.',
  alternates: {
    canonical: 'https://truejobsindia.com/jobs',
  },
};

export default async function JobsPage() {
  const initialData = await getPublishedCollection<JobPosting>('jobs', 100);
  return <JobsClient initialData={initialData} />;
}
