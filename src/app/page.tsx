'use client';

import dynamic from 'next/dynamic';

import { HeroSearch } from "@/components/hero-search";
import { JobCategories } from "@/components/home/job-categories";
import { TabbedUpdates } from "@/components/home/tabbed-updates";

const WhyChooseUs = dynamic(() => import("@/components/home/why-choose-us").then(mod => mod.WhyChooseUs));
const ImportantUpdates = dynamic(() => import("@/components/home/important-updates").then(mod => mod.ImportantUpdates));
const WebsiteStats = dynamic(() => import("@/components/home/website-stats").then(mod => mod.WebsiteStats));
const JobAlert = dynamic(() => import("@/components/home/job-alert").then(mod => mod.JobAlert));
const FaqSection = dynamic(() => import("@/components/home/faq-section").then(mod => mod.FaqSection));

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { JobPosting, JobResult, AdmitCard, BreakingNews, AnswerKey } from '@/lib/types';
import { useMemo } from 'react';

// Helper function to convert Firestore Timestamps or strings to Date objects
const toDate = (date: any): Date => {
  if (!date) return new Date(0); // Return epoch for null/undefined dates
  if (date.seconds) return new Date(date.seconds * 1000); // Firestore Timestamp
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch (e) {
    return new Date(0);
  }
};

export default function Home() {
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'jobs'), limit(50));
  }, [db]);
  const { data: rawJobs, isLoading: jobsLoading } = useCollection<JobPosting>(jobsQuery);
  const jobs = useMemo(() => {
    if (!rawJobs) return null;
    return rawJobs.sort((a, b) => toDate(b.createdAt).getTime() - toDate(a.createdAt).getTime()).slice(0, 8);
  }, [rawJobs]);

  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'results'), limit(50));
  }, [db]);
  const { data: rawResults, isLoading: resultsLoading } = useCollection<JobResult>(resultsQuery);
  const results = useMemo(() => {
    if (!rawResults) return null;
    return rawResults.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawResults]);

  const admitCardsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'admit_cards'), limit(50));
  }, [db]);
  const { data: rawAdmitCards, isLoading: admitCardsLoading } = useCollection<AdmitCard>(admitCardsQuery);
  const admitCards = useMemo(() => {
    if (!rawAdmitCards) return null;
    return rawAdmitCards.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawAdmitCards]);

  const answerKeysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer-keys'), limit(50));
  }, [db]);
  const { data: rawAnswerKeys, isLoading: answerKeysLoading } = useCollection<AnswerKey>(answerKeysQuery);
    const answerKeys = useMemo(() => {
    if (!rawAnswerKeys) return null;
    return rawAnswerKeys.sort((a, b) => toDate(b.createdAt || b.postedDate).getTime() - toDate(a.createdAt || a.postedDate).getTime()).slice(0, 8);
  }, [rawAnswerKeys]);

  const syllabusQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'syllabus'), limit(10));
  }, [db]);
  const { data: rawSyllabus, isLoading: syllabusLoading } = useCollection<Syllabus>(syllabusQuery);

  const otherExamsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'other_exams'), limit(10));
  }, [db]);
  const { data: rawOtherExams, isLoading: otherExamsLoading } = useCollection<any>(otherExamsQuery);

  const updatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'breaking_news'), limit(10));
  }, [db]);
  const { data: updates, isLoading: updatesLoading } = useCollection<BreakingNews>(updatesQuery);

  const combinedUpdates = useMemo(() => {
    const news = (updates || []).map(u => ({
      ...u,
      type: 'News'
    }));
    
    const latestJobs = (jobs || []).map(job => ({
      id: job.id,
      title: job.title,
      url: `/jobs/${job.slug || job.id}`,
      publicationDate: job.createdAt || job.postedDate,
      relatedEntityType: 'jobs' as const,
      type: 'Job'
    }));

    const latestResults = (results || []).map(res => ({
      id: res.id,
      title: res.title || res.examName || `${res.organization} Result`,
      url: `/results/${res.slug || res.id}`,
      publicationDate: res.createdAt || res.postedDate,
      relatedEntityType: 'results' as const,
      type: 'Result'
    }));

    const latestAdmitCards = (admitCards || []).map(ac => ({
      id: ac.id,
      title: (ac as any).seo?.metaTitle || ac.title || ac.examName || `${ac.organization} Admit Card`,
      url: `/admit-cards/${ac.slug || ac.id}`,
      publicationDate: ac.createdAt || ac.postedDate,
      relatedEntityType: 'admit-cards' as const,
      type: 'Admit Card'
    }));

    const latestAnswerKeys = (answerKeys || []).map(ak => ({
      id: ak.id,
      title: (ak as any).seo?.metaTitle || ak.title || ak.examName || `${ak.organization} Answer Key`,
      url: `/answer-keys/${ak.slug || ak.id}`,
      publicationDate: ak.createdAt || ak.postedDate,
      relatedEntityType: 'answer-keys' as const,
      type: 'Answer Key'
    }));

    const latestSyllabus = (rawSyllabus || []).map(s => ({
      id: s.id,
      title: `${s.examName || s.title} Syllabus`,
      url: `/syllabus/${s.slug || s.id}`,
      publicationDate: s.postedDate || (s as any).createdAt,
      relatedEntityType: 'syllabus' as const,
      type: 'Syllabus'
    }));

    const latestOther = (rawOtherExams || []).map(oe => ({
      id: oe.id,
      title: oe.title || oe.examName || `${oe.authority} Update`,
      url: `/other-exams/${oe.slug || oe.id}`,
      publicationDate: oe.postedDate || oe.createdAt,
      relatedEntityType: 'other-exams' as const,
      type: 'Other'
    }));

    const allRaw = [
      ...news, 
      ...latestJobs, 
      ...latestResults, 
      ...latestAdmitCards, 
      ...latestAnswerKeys,
      ...latestSyllabus,
      ...latestOther
    ];

    // Deduplicate by ID to ensure each post appears only once
    const uniqueMap = new Map();
    allRaw.forEach(item => {
      if (!uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item);
      }
    });

    return Array.from(uniqueMap.values())
      .sort((a, b) => {
        const dateA = toDate(a.publicationDate || (a as any).createdAt);
        const dateB = toDate(b.publicationDate || (b as any).createdAt);
        return dateB.getTime() - dateA.getTime();
      }).slice(0, 20);
  }, [updates, jobs, results, admitCards, answerKeys, rawSyllabus, rawOtherExams]);

  const isCombinedLoading = jobsLoading || resultsLoading || admitCardsLoading || answerKeysLoading || updatesLoading || syllabusLoading || otherExamsLoading;

  return (
    <>
      <HeroSearch updates={combinedUpdates as any} />
      <JobCategories />
      <TabbedUpdates 
        jobs={jobs} 
        results={results} 
        admitCards={admitCards}
        answerKeys={answerKeys}
        isLoading={isCombinedLoading} 
      />
      <WhyChooseUs />
      <ImportantUpdates updates={combinedUpdates as any} isLoading={isCombinedLoading} />
       <WebsiteStats 
        jobsCount={15000}
        studentsCount={50000}
        departmentsCount={300}
      />
      <JobAlert />
      <FaqSection />
    </>
  );
}
