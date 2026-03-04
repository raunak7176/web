
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Syllabus } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Building2, Download, ArrowLeft, Lightbulb, FileText, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function SyllabusDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const syllabusRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'syllabus', params.id as string);
  }, [db, params.id]);

  const { data: syllabus, isLoading } = useDoc<Syllabus>(syllabusRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!syllabus) return <div className="text-center py-24 font-bold text-gray-500">Syllabus not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Button variant="ghost" asChild className="hover:bg-gray-200">
            <Link href="/syllabus"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Syllabus</Link>
          </Button>
          <Button variant="outline" size="sm" className="rounded-xl">
            <Share2 className="w-4 h-4 mr-2" /> Share
          </Button>
        </div>
        
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-amber-500 p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BookOpen className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm mb-6">
                Curriculum Guide
              </div>
              <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
                {syllabus.title}
              </h1>
              <div className="flex items-center text-amber-50/90 font-medium">
                <Building2 className="w-5 h-5 mr-2" /> {syllabus.examName}
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-10">
                <section>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <FileText className="w-6 h-6 mr-3 text-amber-500" />
                    Detailed Overview
                  </h3>
                  <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-wrap bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    {syllabus.description}
                  </div>
                </section>

                <section className="bg-amber-50 rounded-3xl p-8 border border-amber-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                  <div className="flex items-center">
                    <div className="bg-amber-500 p-4 rounded-2xl mr-5 shadow-lg shadow-amber-200">
                      <Download className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-amber-900 text-lg">Download PDF</h4>
                      <p className="text-sm text-amber-700">Topic-wise weightage & exam pattern</p>
                    </div>
                  </div>
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-2xl h-16 px-10 text-lg shadow-xl" asChild disabled={!syllabus.downloadUrl}>
                    <Link href={syllabus.downloadUrl || '#'} target="_blank">
                      Get Syllabus Now
                    </Link>
                  </Button>
                </section>
              </div>

              <div className="lg:col-span-1 space-y-8">
                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-6 flex items-center">
                    <Lightbulb className="w-5 h-5 mr-2 text-amber-500" />
                    Study Tips
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Review the exam pattern thoroughly.",
                      "Identify high-weightage topics.",
                      "Create a structured study plan.",
                      "Solve previous year mock tests."
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <span className="text-sm text-gray-600 font-medium">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-600 p-8 rounded-3xl text-white">
                  <h4 className="font-bold mb-4">Latest Updates</h4>
                  <p className="text-sm text-blue-100 mb-6">Stay informed about changes in the examination pattern or syllabus updates.</p>
                  <Button variant="secondary" className="w-full rounded-xl font-bold bg-white text-blue-600 hover:bg-blue-50" asChild>
                    <Link href="/notifications">View Notifications</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 italic">
            Disclaimer: The syllabus provided is for reference. Please cross-verify with the official notification released by the respective recruitment board.
          </p>
        </div>
      </div>
    </div>
  );
}
