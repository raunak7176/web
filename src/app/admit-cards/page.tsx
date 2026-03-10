'use client'

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase'
import { collection, query, orderBy } from 'firebase/firestore'
import { AdmitCard } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import { CreditCard } from 'lucide-react'
import Link from 'next/link'

export default function AdmitCardsPage() {
  const db = useFirestore()

  const cardsQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, 'admit_cards'), orderBy('postedDate', 'desc'))
  }, [db])

  const { data: cards, isLoading } = useCollection<AdmitCard>(cardsQuery)

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-10">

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-xl" />
            ))}
          </div>
        )}

        {/* Cards */}
        {!isLoading && cards && cards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {cards.map((card) => (
              <Link
                key={card.id}
                href={`/admit-cards/${card.id}`}
                className="group border rounded-xl p-5 bg-card hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg group-hover:text-primary transition">
                  {card.title}
                </h3>

                <p className="text-sm text-muted-foreground mt-1">
                  {card.examName}
                </p>

                <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
                  <span>
                    {new Date(card.postedDate).toLocaleDateString("en-IN")}
                  </span>

                  <span className="text-primary font-semibold">
                    View →
                  </span>
                </div>
              </Link>
            ))}

          </div>
        )}

        {/* Empty */}
        {!isLoading && (!cards || cards.length === 0) && (
          <div className="text-center py-20 border border-dashed rounded-xl">
            <p className="text-muted-foreground">
              No admit card updates available right now.
            </p>
          </div>
        )}

      </div>
    </main>
  )
}