
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Syllabus } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Building2, Download, ArrowLeft, Lightbulb } from 'lucide-react';
import Link from 'next/link';

export default function SyllabusDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const syllabusRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'syllabi', params.id as string);
  }, [db, params.id]);

  const { data: syllabus, isLoading } = useDoc<Syllabus>(syllabusRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!syllabus) return <div className="text-center py-24 font-bold text-gray-500">Syllabus not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/syllabi"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Syllabus List</Link>
        </Button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-amber-500 p-8 md:p-12 text-white">
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
              {syllabus.title}
            </h1>
            <div className="flex items-center text-amber-50/80">
              <Building2 className="w-5 h-5 mr-2" /> {syllabus.examName}
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="prose prose-amber max-w-none mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Overview</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {syllabus.description}
              </p>
            </div>

            <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center">
                <div className="bg-amber-500 p-3 rounded-xl mr-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-900">Complete Syllabus PDF</h4>
                  <p className="text-sm text-amber-700">Detailed topic-wise weightage and exam pattern</p>
                </div>
              </div>
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl h-14" asChild>
                <Link href={syllabus.downloadUrl} target="_blank">
                  <Download className="w-5 h-5 mr-2" /> Download Full Syllabus
                </Link>
              </Button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-amber-600 font-bold">
                <Lightbulb className="w-5 h-5" />
                Preparation Tips
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Focus on high-weightage topics first.",
                  "Solve at least 5 years of previous papers.",
                  "Make short notes for quick revision.",
                  "Practice daily mocks to improve speed."
                ].map((tip, i) => (
                  <div key={i} className="flex items-start p-4 bg-gray-50 rounded-xl">
                    <span className="bg-amber-200 text-amber-800 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0">{i+1}</span>
                    <p className="text-sm text-gray-600">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
