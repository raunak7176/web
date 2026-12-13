import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { AnswerKey } from '@/lib/types';
import { AnswerKeysClient } from './answer-keys-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Official Answer Keys 2026 | Download PDF & Raise Objections',
  description:
    'Check official provisional and final answer keys for SSC, Railway, UPSC, Banking, and State government exams.',
  alternates: {
    canonical: 'https://truejobsindia.com/answer-keys',
  },
};

export default async function AnswerKeysPage() {
  const initialData = await getPublishedCollection<AnswerKey>('answer-keys', 100);
  return <AnswerKeysClient initialData={initialData} />;
}
