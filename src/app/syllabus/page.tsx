import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { Syllabus } from '@/lib/types';
import { SyllabusClient } from './syllabus-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Government Exam Syllabus & Exam Pattern 2026 PDF',
  description:
    'Download official syllabus PDFs and check subject-wise exam patterns for SSC, UPSC, Railway, Banking, and State competitive exams.',
  alternates: {
    canonical: 'https://truejobsindia.com/syllabus',
  },
};

export default async function SyllabusPage() {
  const initialData = await getPublishedCollection<Syllabus>('syllabus', 100);
  return <SyllabusClient initialData={initialData} />;
}
