
'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Syllabus } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen } from 'lucide-react';

export default function SyllabiPage() {
  const db = useFirestore();
  const syllabiQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'syllabi'), orderBy('postedDate', 'desc'));
  }, [db]);

  const { data: syllabi, isLoading } = useCollection<Syllabus>(syllabiQuery);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-amber-500 rounded-2xl text-white shadow-lg shadow-amber-200">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Examination Syllabus</h1>
            <p className="text-gray-500 font-medium">Detailed syllabus and pattern for various government exams</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : syllabi && syllabi.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {syllabi.map((syl) => (
              <PortalCard 
                key={syl.id} 
                item={{
                  id: syl.id,
                  title: syl.title,
                  category: 'syllabus',
                  publishDate: syl.postedDate,
                  link: `/syllabi/${syl.id}`,
                  organization: syl.examName,
                  description: syl.description
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">No syllabus records found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
