import type { Metadata } from 'next';
import { getPublishedCollection } from '@/lib/db';
import { JobPosting, JobResult, AdmitCard, BreakingNews, AnswerKey, Syllabus } from '@/lib/types';
import { HomeClient } from './home-client';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://truejobsindia.com',
  },
};

export default async function Home() {
  const [rawJobs, rawResults, rawAdmitCards, rawAnswerKeys, rawSyllabus, rawOtherExams, updates] =
    await Promise.all([
      getPublishedCollection<JobPosting>('jobs', 25),
      getPublishedCollection<JobResult>('results', 25),
      getPublishedCollection<AdmitCard>('admit_cards', 25),
      getPublishedCollection<AnswerKey>('answer-keys', 25),
      getPublishedCollection<Syllabus>('syllabus', 10),
      getPublishedCollection<any>('other_exams', 10),
      getPublishedCollection<BreakingNews>('breaking_news', 10),
    ]);

  return (
    <HomeClient
      rawJobs={rawJobs}
      rawResults={rawResults}
      rawAdmitCards={rawAdmitCards}
      rawAnswerKeys={rawAnswerKeys}
      rawSyllabus={rawSyllabus}
      rawOtherExams={rawOtherExams}
      updates={updates}
    />
  );
}
