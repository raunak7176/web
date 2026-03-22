
'use client'

import { Header } from '@/components/answer-keys/header'
import { RaiseObjectionSection } from '@/components/answer-keys/raise-objection-section'
import { PreviousAnswerKeys } from '@/components/answer-keys/previous-answer-keys'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query } from 'firebase/firestore'
import { useMemo } from 'react'

import { AnswerKey } from '@/lib/types'
import { PortalCard } from '@/components/PortalCard'
import { Skeleton } from '@/components/ui/skeleton'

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

export default function AnswerKeysPage() {

  const db = useFirestore()

  const keysQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(
      collection(db, 'answer_keys')
    )
  }, [db])

  const { data: keys, isLoading } = useCollection<AnswerKey>(keysQuery)

  const sortedKeys = useMemo(() => {
    if (!keys) return [];
    return [...keys].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [keys]);

  return (
    <main className="min-h-screen bg-background">

      {/* Header UI (NEW UI) */}
      <Header />

      {/* Answer Keys Grid (Merged with Firebase Data) */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-48 rounded-2xl" />
              ))}
            </div>
          ) : sortedKeys && sortedKeys.length > 0 ? (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {sortedKeys.map((key) => (
                <PortalCard
                  key={key.id}
                  item={{
                    id: key.id,
                    title: key.title,
                    category: 'answer_keys',
                    publishDate: key.postedDate,
                    link: key.downloadUrl
                      ? key.downloadUrl
                      : `/answer-keys/${key.id}`,
                    organization: key.examName,
                  }}
                />
              ))}

            </div>

          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <p className="text-gray-500 font-medium">
                No answer keys available at this time.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Extra UI Sections */}
      <RaiseObjectionSection />

      <PreviousAnswerKeys />

    </main>
  )
}
