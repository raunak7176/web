'use client';

import { Header } from '@/components/answer-keys/header';
import { RaiseObjectionSection } from '@/components/answer-keys/raise-objection-section';
import { PreviousAnswerKeys } from '@/components/answer-keys/previous-answer-keys';
import { useMemo } from 'react';
import { AnswerKey } from '@/lib/types';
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

interface AnswerKeysClientProps {
  initialData: AnswerKey[];
}

export function AnswerKeysClient({ initialData }: AnswerKeysClientProps) {
  const sortedKeys = useMemo(() => {
    return [...initialData].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [initialData]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header UI (NEW UI) */}
      <Header />

      {/* Answer Keys Grid (Merged with Firebase Data) */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {sortedKeys && sortedKeys.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sortedKeys.map((key) => (
                <PortalCard
                  key={key.id}
                  item={{
                    id: key.id,
                    title: key.title || key.examName || 'Answer Key',
                    category: 'answer-keys',
                    publishDate: key.postedDate,
                    link: `/answer-keys/${key.slug || key.id}`,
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
  );
}
