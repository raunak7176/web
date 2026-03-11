'use client'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query, limit } from 'firebase/firestore'
import { useMemo } from 'react'
import { BreakingNews } from '@/lib/types'

import { Bell, Clock, ExternalLink } from 'lucide-react'

import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

import Link from 'next/link'

export default function NotificationsPage() {

  const db = useFirestore()

  const newsQuery = useMemoFirebase(() => {
    if (!db) return null

    return query(
      collection(db, 'breaking_news'),
      limit(50)
    )

  }, [db])

  const { data: news, isLoading } = useCollection<BreakingNews>(newsQuery)

  const sortedNews = useMemo(() => {
    if (!news) return [];
    return [...news].sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
  }, [news]);

  return (

    <div className="py-12 bg-gray-50 min-h-screen">

      <div className="max-w-4xl mx-auto px-4">

        {/* Page Header */}

        <div className="flex items-center gap-4 mb-10">

          <div className="p-3 bg-red-600 rounded-2xl text-white shadow-lg shadow-red-200">
            <Bell className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">
              Recent Notifications
            </h1>

            <p className="text-gray-500 font-medium">
              Chronological history of all alerts and updates
            </p>
          </div>

        </div>

        {/* Loading */}

        {isLoading ? (

          <div className="space-y-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>

        ) : sortedNews && sortedNews.length > 0 ? (

          <div className="space-y-4">

            {sortedNews.map((item) => (

              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow"
              >

                <div className="bg-red-50 p-3 rounded-xl shrink-0">
                  <Bell className="w-5 h-5 text-red-600" />
                </div>

                <div className="flex-grow">

                  <div className="flex justify-between items-start mb-2">

                    <h3 className="font-bold text-gray-900 leading-tight pr-4">
                      {item.title}
                    </h3>

                    <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase whitespace-nowrap">
                      <Clock className="w-3 h-3 mr-1" />
                      {item.publicationDate}
                    </div>

                  </div>

                  <p className="text-sm text-gray-500 mb-4">
                    {item.content}
                  </p>

                  {item.url && (
                    <Button
                      variant="link"
                      className="p-0 h-auto text-blue-600 font-bold text-sm"
                      asChild
                    >
                      <Link href={item.url} target="_blank">
                        Official Link
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </Link>
                    </Button>
                  )}

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">
              No historical notifications available.
            </p>
          </div>

        )}

      </div>

    </div>
  )
}
