'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, Suspense } from 'react';
import { useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, query, limit } from 'firebase/firestore';
import { isPubliclyPublished } from '@/lib/db';
import { JobPosting } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Search as SearchIcon } from 'lucide-react';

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


function SearchContent() {
  const searchParams = useSearchParams();
  const queryText = searchParams.get('q') || '';
  const db = useFirestore();

  const jobsQuery = useMemoFirebase(() => db ? query(collection(db, 'jobs'), limit(100)) : null, [db]);
  const resultsQuery = useMemoFirebase(() => db ? query(collection(db, 'results'), limit(100)) : null, [db]);
  const admitCardsQuery = useMemoFirebase(() => db ? query(collection(db, 'admit_cards'), limit(100)) : null, [db]);
  const answerKeysQuery = useMemoFirebase(() => db ? query(collection(db, 'answer-keys'), limit(100)) : null, [db]);
  const syllabusQuery = useMemoFirebase(() => db ? query(collection(db, 'syllabus'), limit(100)) : null, [db]);
  const otherExamsQuery = useMemoFirebase(() => db ? query(collection(db, 'other_exams'), limit(100)) : null, [db]);

  const { data: jobs, isLoading: jobsLoading } = useCollection<any>(jobsQuery);
  const { data: results, isLoading: resultsLoading } = useCollection<any>(resultsQuery);
  const { data: admitCards, isLoading: admitCardsLoading } = useCollection<any>(admitCardsQuery);
  const { data: answerKeys, isLoading: answerKeysLoading } = useCollection<any>(answerKeysQuery);
  const { data: syllabus, isLoading: syllabusLoading } = useCollection<any>(syllabusQuery);
  const { data: otherExams, isLoading: otherExamsLoading } = useCollection<any>(otherExamsQuery);

  const isLoading = jobsLoading || resultsLoading || admitCardsLoading || answerKeysLoading || syllabusLoading || otherExamsLoading;
  
  const filteredAndSortedItems = useMemo(() => {
    const allItems: any[] = [];
    
    if (jobs) jobs.forEach((item: any) => allItems.push({ ...item, categoryType: 'jobs' }));
    if (results) results.forEach((item: any) => allItems.push({ ...item, categoryType: 'results' }));
    if (admitCards) admitCards.forEach((item: any) => allItems.push({ ...item, categoryType: 'admit_cards' }));
    if (answerKeys) answerKeys.forEach((item: any) => allItems.push({ ...item, categoryType: 'answer-keys' }));
    if (syllabus) syllabus.forEach((item: any) => allItems.push({ ...item, categoryType: 'syllabus' }));
    if (otherExams) otherExams.forEach((item: any) => allItems.push({ ...item, categoryType: 'other_exams' }));

    const filtered = allItems.filter(item => 
      isPubliclyPublished(item.status) && (
        item.title?.toLowerCase().includes(queryText.toLowerCase()) ||
        item.authority?.toLowerCase().includes(queryText.toLowerCase()) ||
        item.examName?.toLowerCase().includes(queryText.toLowerCase()) ||
        item.state?.toLowerCase().includes(queryText.toLowerCase())
      )
    );

    return filtered.sort((a, b) => {
      const dateA = toDate(a.postedDate || a.createdAt || a.resultDate || a.releaseDate).getTime();
      const dateB = toDate(b.postedDate || b.createdAt || b.resultDate || b.releaseDate).getTime();
      return dateB - dateA;
    });
  }, [jobs, results, admitCards, answerKeys, syllabus, otherExams, queryText]);

  const mapToPortalItem = (item: any) => {
    let link = '#';
    switch (item.categoryType) {
      case 'jobs': link = `/jobs/${item.slug || item.id}`; break;
      case 'results': link = `/results/${item.slug || item.id}`; break;
      case 'admit_cards': link = `/admit-cards/${item.slug || item.id}`; break;
      case 'answer-keys': link = `/answer-keys/${item.slug || item.id}`; break;
      case 'syllabus': link = `/syllabus/${item.slug || item.id}`; break;
      case 'other_exams': link = item.detailsUrl || `/other-exams#${item.slug || item.id}`; break;
    }

    return {
      id: item.id,
      title: item.title || item.examName,
      category: item.categoryType,
      publishDate: toDate(item.postedDate || item.createdAt || item.resultDate || item.releaseDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      link: link,
      organization: item.authority || item.conductingAuthority,
      description: item.description || item.fullDescription?.substring(0, 100) + '...'
    };
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-lg shadow-orange-200">
            <SearchIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Search Results</h1>
            <p className="text-gray-500 font-medium">Results for: <span className="text-orange-600 font-bold">"{queryText}"</span></p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : filteredAndSortedItems && filteredAndSortedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredAndSortedItems.map((item) => (
              <PortalCard 
                key={`${item.id}-${item.categoryType}`} 
                item={mapToPortalItem(item)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-xl font-medium">No matches found for your search.</p>
            <p className="text-gray-400 mt-2">Try different keywords or browse by category.</p>
          </div>
        )}
      </div>
    </div>
  );
}


export default function SearchPage() {
  return (
    <Suspense fallback={
        <div className="py-12 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-orange-600 rounded-2xl text-white shadow-lg shadow-orange-200">
                    <SearchIcon className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Search Results</h1>
                    <p className="text-gray-500 font-medium">Loading...</p>
                </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-64 rounded-2xl" />
                ))}
                </div>
            </div>
        </div>
    }>
        <SearchContent />
    </Suspense>
  );
}
