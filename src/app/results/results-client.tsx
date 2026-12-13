'use client';

import { useMemo } from 'react';
import { JobResult } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { FileCheck } from 'lucide-react';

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

interface ResultsClientProps {
  initialData: JobResult[];
}

export function ResultsClient({ initialData }: ResultsClientProps) {
  const sortedResults = useMemo(() => {
    return [...initialData].sort((a, b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  }, [initialData]);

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

        {sortedResults && sortedResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sortedResults.map((res) => (
              <PortalCard
                key={res.id}
                item={{
                  id: res.id,
                  title: res.title,
                  category: 'results',
                  publishDate: res.postedDate,
                  link: (res as any).detailsUrl
                    ? (res as any).detailsUrl
                    : `/results/${res.slug || res.id}`,
                  organization: res.examName,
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
  );
}
