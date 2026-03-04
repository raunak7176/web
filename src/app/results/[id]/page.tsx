
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { JobResult } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { FileCheck, Calendar, Building2, Share2, Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ResultDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const resultRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'results', params.id as string);
  }, [db, params.id]);

  const { data: result, isLoading } = useDoc<JobResult>(resultRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!result) return <div className="text-center py-24 font-bold text-gray-500">Result announcement not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Button variant="ghost" asChild className="mb-6 hover:bg-gray-100">
          <Link href="/results"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Results</Link>
        </Button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-emerald-600 p-8 md:p-12 text-white">
            <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm mb-6">
              Official Result
            </div>
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
              {result.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-emerald-50/80">
              <div className="flex items-center"><Building2 className="w-5 h-5 mr-2" /> {result.examName}</div>
              <div className="flex items-center"><Calendar className="w-5 h-5 mr-2" /> Declared on: {result.resultDate}</div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100 mb-10 text-center">
              <div className="bg-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
                <FileCheck className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-900 mb-2">Examination Results Available</h2>
              <p className="text-emerald-700 mb-8 max-w-md mx-auto">
                The results for {result.examName} have been officially declared. You can download the PDF or view the scorecard using the button below.
              </p>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-14 px-10 rounded-2xl shadow-xl" asChild disabled={!result.detailsUrl}>
                <Link href={result.detailsUrl || '#'} target="_blank">
                  <Download className="w-5 h-5 mr-2" /> Download Result PDF
                </Link>
              </Button>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">How to Check Your Result?</h3>
              <ol className="list-decimal list-inside space-y-3 text-gray-600">
                <li>Click on the Download button above to open the official portal.</li>
                <li>Enter your Roll Number/Registration ID and Date of Birth.</li>
                <li>Click on Submit/Login button.</li>
                <li>Your scorecard or the merit list will appear on the screen.</li>
                <li>Search for your name/roll number using Ctrl+F.</li>
              </ol>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
              <p className="text-xs text-gray-400 italic">Posted on: {result.postedDate}</p>
              <Button variant="outline" size="sm" className="rounded-xl"><Share2 className="w-4 h-4 mr-2" /> Share with Friends</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
