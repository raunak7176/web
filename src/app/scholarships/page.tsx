'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { useMemo } from 'react';
import { Scholarship } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { GraduationCap } from 'lucide-react';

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

export default function ScholarshipsPage() {
  const db = useFirestore();
  const scholarQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'scholarships'));
  }, [db]);

  const { data: scholarships, isLoading } = useCollection<Scholarship>(scholarQuery);

  const sortedScholarships = useMemo(() => {
    if (!scholarships) return [];
    return [...scholarships].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [scholarships]);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Available Scholarships</h1>
            <p className="text-gray-500 font-medium">Financial aid opportunities for meritorious and needy students</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : sortedScholarships && sortedScholarships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedScholarships.map((sch) => (
              <PortalCard 
                key={sch.id} 
                item={{
                  id: sch.id,
                  title: sch.title,
                  category: 'scholarships',
                  publishDate: sch.postedDate,
                  link: sch.detailsUrl || '#',
                  organization: sch.organization,
                  description: sch.eligibility
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No scholarships found. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
