
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { AdmitCard } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { CreditCard, Calendar, Building2, Download, ArrowLeft, Info } from 'lucide-react';
import Link from 'next/link';

export default function AdmitCardDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const cardRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'admit_cards', params.id as string);
  }, [db, params.id]);

  const { data: card, isLoading } = useDoc<AdmitCard>(cardRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!card) return <div className="text-center py-24 font-bold text-gray-500">Admit card information not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/admit-cards"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Admit Cards</Link>
        </Button>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-purple-600 p-8 md:p-12 text-white">
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
              {card.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-purple-50/80">
              <div className="flex items-center"><Building2 className="w-5 h-5 mr-2" /> {card.examName}</div>
              {card.examDate && <div className="flex items-center"><Calendar className="w-5 h-5 mr-2" /> Exam Date: {card.examDate}</div>}
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-purple-50 rounded-2xl p-6 border border-purple-100">
                <h3 className="font-bold text-purple-900 mb-2 flex items-center">
                  <Info className="w-4 h-4 mr-2" /> Release Details
                </h3>
                <p className="text-sm text-purple-700">Available from: <span className="font-bold">{card.releaseDate}</span></p>
                <p className="text-sm text-purple-700 mt-1">Status: <span className="text-green-600 font-bold">Released</span></p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-bold text-blue-900 mb-2 flex items-center">
                  <CreditCard className="w-4 h-4 mr-2" /> Exam Info
                </h3>
                <p className="text-sm text-blue-700">Exam Name: <span className="font-bold">{card.examName}</span></p>
                <p className="text-sm text-blue-700 mt-1">Portal Type: <span className="font-bold">{card.category}</span></p>
              </div>
            </div>

            <div className="text-center mb-12">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white font-bold h-16 px-12 rounded-2xl text-lg shadow-xl" asChild disabled={!card.downloadUrl}>
                <Link href={card.downloadUrl || '#'} target="_blank">
                  <Download className="w-6 h-6 mr-3" /> Download Admit Card Now
                </Link>
              </Button>
              <p className="text-xs text-gray-400 mt-4">Make sure you have your registration number and date of birth ready.</p>
            </div>

            <div className="prose prose-purple max-w-none bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Important Instructions</h3>
              <ul className="text-gray-600 space-y-2">
                <li>Download and print at least 2 copies of the admit card.</li>
                <li>Check the examination venue, timing, and date carefully.</li>
                <li>Carry a valid photo ID proof (Aadhar/Voter/Driving License) in original.</li>
                <li>Reporting time is usually 60-90 minutes before the exam start.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
