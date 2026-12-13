import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { OtherExam } from '@/lib/types';
import { OtherExamsClient } from './other-exams-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Other Exams & Scholarships 2026 | Entrance & Admission Updates',
  description:
    'Explore national and state scholarships, school admission tests, and entrance exam notifications on True Jobs India.',
  alternates: {
    canonical: 'https://truejobsindia.com/other-exams',
  },
};

export default async function OtherExamsPage() {
  const initialData = await getPublishedCollection<OtherExam>('other_exams', 100);
  return <OtherExamsClient initialData={initialData} />;
}
