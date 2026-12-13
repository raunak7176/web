import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { AdmitCard } from '@/lib/types';
import { AdmitCardsClient } from './admit-cards-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Download Government Exam Admit Cards 2026',
  description:
    'Download official admit cards and hall tickets for upcoming SSC, Railway, UPSC, Banking, and State government examinations.',
  alternates: {
    canonical: 'https://truejobsindia.com/admit-cards',
  },
};

export default async function AdmitCardsPage() {
  const initialData = await getPublishedCollection<AdmitCard>('admit_cards', 100);
  return <AdmitCardsClient initialData={initialData} />;
}
