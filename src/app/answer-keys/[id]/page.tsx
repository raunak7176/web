
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { AnswerKey } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Key, Calendar, Building2, Download, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function AnswerKeyDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const keyRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'answer-keys', params.id as string);
  }, [db, params.id]);

  const { data: key, isLoading } = useDoc<AnswerKey>(keyRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!key) return <div className="text-center py-24 font-bold text-gray-500">Answer key not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Button variant="ghost" asChild className="mb-6 hover:bg-gray-100">
          <Link href="/answer-keys"><ArrowLeft className="w-4 h-4 mr-2" /> All Answer Keys</Link>
        </Button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-orange-500 p-8 md:p-12 text-white">
            <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm mb-6">
              Verified Key
            </div>
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
              {key.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-orange-50/80">
              <div className="flex items-center"><Building2 className="w-5 h-5 mr-2" /> {key.examName}</div>
              <div className="flex items-center"><Calendar className="w-5 h-5 mr-2" /> Released: {key.releaseDate}</div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-orange-100 rounded-3xl mb-10">
              <Key className="w-12 h-12 text-orange-400 mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Official Answer Key Available</h2>
              <p className="text-gray-500 text-center max-w-sm mb-8">
                Download the official {key.examName} answer key to verify your responses.
              </p>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl h-14 px-10" asChild disabled={!key.downloadUrl}>
                <Link href={key.downloadUrl || '#'} target="_blank">
                  <Download className="w-5 h-5 mr-2" /> Download Key (PDF)
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">How to Challenge?</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  If you find any discrepancy in the official answer key, you can raise objections through the official portal within the stipulated time. Usually, a fee per question is charged.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">Important Dates</h3>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                    <span>Exam Date: {key.examDate || 'Check Notification'}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" />
                    <span>Key Release: {key.releaseDate}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
