'use client';

import { useMemo } from 'react';
import { AdmitCard } from '@/lib/types';
import { CreditCard } from 'lucide-react';
import { PortalCard } from '@/components/PortalCard';

const toDate = (date: any): Date => {
  if (!date) return new Date(0);
  if (date.seconds) return new Date(date.seconds * 1000);
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch {
    return new Date(0);
  }
};

interface AdmitCardsClientProps {
  initialData: AdmitCard[];
}

export function AdmitCardsClient({ initialData }: AdmitCardsClientProps) {
  const sortedCards = useMemo(() => {
    return [...initialData].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [initialData]);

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

        {/* Cards */}
        {sortedCards && sortedCards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sortedCards.map((card) => (
              <PortalCard
                key={card.id}
                item={{
                  id: card.id,
                  title: card.title,
                  category: 'admit_cards',
                  publishDate: card.postedDate,
                  link: (card as any).downloadUrl ? (card as any).downloadUrl : `/admit-cards/${card.slug || card.id}`,
                  organization: card.examName,
                }}
              />
            ))}
          </div>
        )}

        {/* Empty */}
        {(!sortedCards || sortedCards.length === 0) && (
          <div className="text-center py-20 border border-dashed rounded-xl bg-white">
            <p className="text-muted-foreground">
              No admit card updates available right now.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
