'use client'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query } from 'firebase/firestore'
import { useMemo } from 'react'
import { AdmitCard } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import { CreditCard } from 'lucide-react'
import Link from 'next/link'
import { PortalCard } from '@/components/PortalCard'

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

export default function AdmitCardsPage() {
  const db = useFirestore()

  const cardsQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, 'admit_cards'))
  }, [db])

  const { data: cards, isLoading } = useCollection<AdmitCard>(cardsQuery)

  const sortedCards = useMemo(() => {
    if (!cards) return [];
    return [...cards].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [cards]);

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 rounded-xl bg-purple-600 text-white">
            <CreditCard className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-3xl font-bold">Admit Cards</h1>
            <p className="text-muted-foreground text-sm">
              Download hall tickets for upcoming examinations
            </p>
          </div>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}
          </div>
        )}

        {/* Cards */}
        {!isLoading && sortedCards && sortedCards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedCards.map((card) => (
              <PortalCard
                key={card.id}
                item={{
                  id: card.id,
                  title: card.title,
                  category: 'admit_cards',
                  publishDate: card.postedDate,
                  link: card.downloadUrl ? card.downloadUrl : `/admit-cards/${card.id}`,
                  organization: card.examName,
                }}
              />
            ))}
          </div>
        )}

        {/* Empty */}
        {!isLoading && (!sortedCards || sortedCards.length === 0) && (
          <div className="text-center py-20 border border-dashed rounded-xl bg-white">
            <p className="text-muted-foreground">
              No admit card updates available right now.
            </p>
          </div>
        )}

      </div>
    </main>
  )
}
