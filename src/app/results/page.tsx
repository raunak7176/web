'use client'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query } from 'firebase/firestore'
import { useMemo } from 'react'
import { JobResult } from '@/lib/types'
import { PortalCard } from '@/components/PortalCard'
import { Skeleton } from '@/components/ui/skeleton'

import { FileCheck } from 'lucide-react'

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
    return [...results].sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}

          </div>

        ) : sortedResults && sortedResults.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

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
