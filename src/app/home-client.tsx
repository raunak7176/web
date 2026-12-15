'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

import { HeroSearch } from '@/components/hero-search';
import { JobCategories } from '@/components/home/job-categories';
import { TabbedUpdates } from '@/components/home/tabbed-updates';

const WhyChooseUs = dynamic(() => import('@/components/home/why-choose-us').then((mod) => mod.WhyChooseUs));
const ImportantUpdates = dynamic(() => import('@/components/home/important-updates').then((mod) => mod.ImportantUpdates));
const WebsiteStats = dynamic(() => import('@/components/home/website-stats').then((mod) => mod.WebsiteStats));
const JobAlert = dynamic(() => import('@/components/home/job-alert').then((mod) => mod.JobAlert));
const FaqSection = dynamic(() => import('@/components/home/faq-section').then((mod) => mod.FaqSection));

import { JobPosting, JobResult, AdmitCard, BreakingNews, AnswerKey, Syllabus } from '@/lib/types';

const toDate = (date: any): Date => {
  if (!date) return new Date(0);
  if (date.seconds) return new Date(date.seconds * 1000);
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch {
    return new Date(0);
  }
};

interface HomeClientProps {
  rawJobs: JobPosting[];
  rawResults: JobResult[];
  rawAdmitCards: AdmitCard[];
  rawAnswerKeys: AnswerKey[];
  rawSyllabus: Syllabus[];
  rawOtherExams: any[];
  updates: BreakingNews[];
}

export function HomeClient({
  rawJobs,
  rawResults,
  rawAdmitCards,
  rawAnswerKeys,
  rawSyllabus,
  rawOtherExams,
  updates,
}: HomeClientProps) {
  const jobs = useMemo(() => {
    return [...rawJobs]
      .sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime())
      .slice(0, 8);
  }, [rawJobs]);

  const results = useMemo(() => {
    return [...rawResults]
      .sort(
        (a, b) =>
          toDate((b as any).createdAt || b.postedDate).getTime() -
          toDate((a as any).createdAt || a.postedDate).getTime()
      )
      .slice(0, 8);
  }, [rawResults]);

  const admitCards = useMemo(() => {
    return [...rawAdmitCards]
      .sort(
        (a, b) =>
          toDate((b as any).createdAt || b.postedDate).getTime() -
          toDate((a as any).createdAt || a.postedDate).getTime()
      )
      .slice(0, 8);
  }, [rawAdmitCards]);

  const answerKeys = useMemo(() => {
    return [...rawAnswerKeys]
      .sort(
        (a, b) =>
          toDate((b as any).createdAt || b.postedDate).getTime() -
          toDate((a as any).createdAt || a.postedDate).getTime()
      )
      .slice(0, 8);
  }, [rawAnswerKeys]);

  const combinedUpdates = useMemo(() => {
    const news = (updates || []).map((u) => ({
      ...u,
      type: 'News',
    }));

    const latestJobs = (jobs || []).map((job) => ({
      id: job.id,
      title: job.title,
      url: `/jobs/${job.slug || job.id}`,
      publicationDate: job.createdAt || job.postedDate,
      relatedEntityType: 'jobs' as const,
      type: 'Job',
    }));

    const latestResults = (results || []).map((res) => ({
      id: res.id,
      title: res.title || res.examName || `${res.organization} Result`,
      url: `/results/${res.slug || res.id}`,
      publicationDate: (res as any).createdAt || res.postedDate,
      relatedEntityType: 'results' as const,
      type: 'Result',
    }));

    const latestAdmitCards = (admitCards || []).map((ac) => ({
      id: ac.id,
      title: (ac as any).seo?.metaTitle || ac.title || ac.examName || `${ac.organization} Admit Card`,
      url: `/admit-cards/${ac.slug || ac.id}`,
      publicationDate: (ac as any).createdAt || ac.postedDate,
      relatedEntityType: 'admit-cards' as const,
      type: 'Admit Card',
    }));

    const latestAnswerKeys = (answerKeys || []).map((ak) => ({
      id: ak.id,
      title: (ak as any).seo?.metaTitle || ak.title || ak.examName || `${ak.organization} Answer Key`,
      url: `/answer-keys/${ak.slug || ak.id}`,
      publicationDate: (ak as any).createdAt || ak.postedDate,
      relatedEntityType: 'answer-keys' as const,
      type: 'Answer Key',
    }));

    const latestSyllabus = (rawSyllabus || []).map((s) => ({
      id: s.id,
      title: `${s.examName || s.title} Syllabus`,
      url: `/syllabus/${s.slug || s.id}`,
      publicationDate: s.postedDate || (s as any).createdAt,
      relatedEntityType: 'syllabus' as const,
      type: 'Syllabus',
    }));

    const latestOther = (rawOtherExams || []).map((oe) => ({
      id: oe.id,
      title: oe.title || oe.examName || `${oe.authority} Update`,
      url: `/other-exams/${oe.slug || oe.id}`,
      publicationDate: oe.postedDate || oe.createdAt,
      relatedEntityType: 'other-exams' as const,
      type: 'Other',
    }));

    const allRaw = [
      ...news,
      ...latestJobs,
      ...latestResults,
      ...latestAdmitCards,
      ...latestAnswerKeys,
      ...latestSyllabus,
      ...latestOther,
    ];

    const uniqueMap = new Map();
    allRaw.forEach((item) => {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
      }
    });

    return Array.from(uniqueMap.values())
      .sort((a, b) => {
        const dateA = toDate(a.publicationDate || (a as any).createdAt);
        const dateB = toDate(b.publicationDate || (b as any).createdAt);
        return dateB.getTime() - dateA.getTime();
      })
      .slice(0, 20);
  }, [updates, jobs, results, admitCards, answerKeys, rawSyllabus, rawOtherExams]);

  const categoryCounts = useMemo(
    () => ({
      jobs: rawJobs?.length || 0,
      results: rawResults?.length || 0,
      admit_cards: rawAdmitCards?.length || 0,
      syllabus: rawSyllabus?.length || 0,
      answer_keys: rawAnswerKeys?.length || 0,
      scholarships: 0,
    }),
    [rawJobs, rawResults, rawAdmitCards, rawSyllabus, rawAnswerKeys]
  );

  return (
    <>
      <HeroSearch updates={combinedUpdates as any} />
      <JobCategories initialCounts={categoryCounts} initialJobs={rawJobs} />
      <TabbedUpdates
        jobs={jobs}
        results={results}
        admitCards={admitCards}
        answerKeys={answerKeys}
        isLoading={false}
      />
      <WhyChooseUs />
      <ImportantUpdates updates={combinedUpdates as any} isLoading={false} />
      <WebsiteStats jobsCount={15000} studentsCount={50000} departmentsCount={300} />
      <JobAlert />
      <FaqSection />
    </>
  );
}
