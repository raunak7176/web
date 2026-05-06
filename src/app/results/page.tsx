'use client'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query } from 'firebase/firestore'
import { useMemo } from 'react'
import { JobResult } from '@/lib/types'
import { PortalCard } from '@/components/PortalCard'
import { Skeleton } from '@/components/ui/skeleton'

import { FileCheck } from 'lucide-react'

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

export default function ResultsPage() {

  const db = useFirestore()

  const resultsQuery = useMemoFirebase(() => {
    if (!db) return null

    return query(
      collection(db, 'results')
    )
  }, [db])

  const { data: results, isLoading } = useCollection<JobResult>(resultsQuery)

  const sortedResults = useMemo(() => {
    if (!results) return [];
    return [...results].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [results]);

  return (

    <div className="py-12 bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-4">

        {/* Page Header */}

        <div className="flex items-center gap-4 mb-12">

          <div className="p-3 bg-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-200">
            <FileCheck className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900">
              Exam Results
            </h1>

            <p className="text-gray-500 font-medium">
              Stay updated with the latest recruitment and entrance exam results
            </p>
          </div>

        </div>

        {/* Loading */}

        {isLoading ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}

          </div>

        ) : sortedResults && sortedResults.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

            {sortedResults.map((res) => (

              <PortalCard
                key={res.id}
                item={{
                  id: res.id,
                  title: res.title,
                  category: 'results',
                  publishDate: res.postedDate,
                  link: res.detailsUrl
                    ? res.detailsUrl
                    : `/results/${res.id}`,
                  organization: res.examName
                }}
              />

            ))}

          </div>

        ) : (

          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">
              No results found at the moment.
            </p>
          </div>

        )}

      </div>

    </div>

  )
}
