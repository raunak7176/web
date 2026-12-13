import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { JobResult } from '@/lib/types';
import { ResultsClient } from './results-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Latest Government Exam Results 2026 | Sarkari Result',
  description:
    'Check latest recruitment and entrance exam results, merit lists, and cut-off marks across SSC, UPSC, Railway, Banking, and State exams.',
  alternates: {
    canonical: 'https://truejobsindia.com/results',
  },
};

export default async function ResultsPage() {
  const initialData = await getPublishedCollection<JobResult>('results', 100);
  return <ResultsClient initialData={initialData} />;
}
