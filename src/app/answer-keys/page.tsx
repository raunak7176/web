'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { AnswerKey } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Key } from 'lucide-react';

export default function AnswerKeysPage() {
  const db = useFirestore();
  const keysQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'answer_keys'), orderBy('postedDate', 'desc'));
  }, [db]);

  const { data: keys, isLoading } = useCollection<AnswerKey>(keysQuery);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-orange-500 rounded-2xl text-white shadow-lg shadow-orange-200">
            <Key className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Answer Keys</h1>
            <p className="text-gray-500 font-medium">Download official answer keys for recent examinations</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : keys && keys.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keys.map((key) => (
              <PortalCard 
                key={key.id} 
                item={{
                  id: key.id,
                  title: key.title,
                  category: 'answer_keys',
                  publishDate: key.postedDate,
                  link: key.downloadUrl ? key.downloadUrl : `/answer-keys/${key.id}`,
                  organization: key.examName
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No answer keys available at this time.</p>
          </div>
        )}
      </div>
    </div>
  );
}
