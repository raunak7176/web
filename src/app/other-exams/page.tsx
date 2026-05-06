'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { useMemo } from 'react';
import { OtherExam } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen } from 'lucide-react';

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

export default function OtherExamsPage() {
  const db = useFirestore();
  const examsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'other_exams'));
  }, [db]);

  const { data: exams, isLoading } = useCollection<OtherExam>(examsQuery);

  const sortedExams = useMemo(() => {
    if (!exams) return [];
    return [...exams].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [exams]);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Other Exams & Scholarships</h1>
            <p className="text-gray-500 font-medium">Find scholarships and entrance exams for various schools and courses.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}
          </div>
        ) : sortedExams && sortedExams.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedExams.map((exam) => (
              <PortalCard 
                key={exam.id} 
                item={{
                  id: exam.id,
                  title: exam.title,
                  category: 'other_exams',
                  publishDate: exam.postedDate,
                  link: exam.detailsUrl || '#',
                  organization: exam.authority,
                  description: exam.description
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No exams or scholarships found. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
