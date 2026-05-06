'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Syllabus } from '@/lib/types';
import { PortalCard } from '@/components/PortalCard';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState, useMemo } from 'react';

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


export default function SyllabusPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const db = useFirestore();
  
  const syllabiQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'syllabus'));
  }, [db]);

  const { data: syllabi, isLoading } = useCollection<Syllabus>(syllabiQuery);

  const filteredAndSortedSyllabi = useMemo(() => {
    if (!syllabi) return [];
    const filtered = syllabi.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.examName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return filtered.sort((a,b) => toDate(b.postedDate).getTime() - toDate(a.postedDate).getTime());
  },[syllabi, searchTerm]);


  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500 rounded-2xl text-white shadow-lg shadow-amber-200">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-headline font-bold text-gray-900 tracking-tight">Exam Syllabus</h1>
              <p className="text-gray-500 font-medium">Official patterns and curriculum for all competitive exams</p>
            </div>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search syllabus..." 
              className="pl-10 h-12 rounded-xl bg-white border-gray-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}
          </div>
        ) : filteredAndSortedSyllabi && filteredAndSortedSyllabi.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAndSortedSyllabi.map((syl) => (
              <PortalCard 
                key={syl.id} 
                item={{
                  id: syl.id,
                  title: syl.title,
                  category: 'syllabus',
                  publishDate: syl.postedDate,
                  link: syl.downloadUrl ? `/syllabus/${syl.id}` : `/syllabus/${syl.id}`,
                  organization: syl.examName,
                  description: syl.description
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">No syllabus found for your search.</p>
            <p className="text-gray-400">Try searching for a different exam or browse the list.</p>
          </div>
        )}
      </div>
    </div>
  );
}
