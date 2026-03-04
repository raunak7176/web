
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Building2, MapPin, Briefcase, Share2, Printer } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const jobRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'jobs', params.id as string);
  }, [db, params.id]);

  const { data: job, isLoading } = useDoc<JobPosting>(jobRef);

  if (isLoading) return <div className="max-w-4xl mx-auto p-12"><Skeleton className="h-96 w-full rounded-3xl" /></div>;
  if (!job) return <div className="text-center py-24">Job not found.</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-blue-600 p-8 md:p-12 text-white">
            <div className="flex justify-between items-start mb-6">
              <div className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                {job.category}
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Share2 className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => window.print()}><Printer className="w-5 h-5" /></Button>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-headline font-bold mb-6 leading-tight">
              {job.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-blue-50/80">
              <div className="flex items-center"><Building2 className="w-5 h-5 mr-2" /> {job.organization}</div>
              <div className="flex items-center"><MapPin className="w-5 h-5 mr-2" /> {job.location}</div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-center">
                <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-2">Posted Date</p>
                <p className="text-lg font-bold text-blue-900">{job.postedDate}</p>
              </div>
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-center">
                <p className="text-xs text-red-600 font-bold uppercase tracking-wider mb-2">Last Date</p>
                <p className="text-lg font-bold text-red-900">{job.applicationEndDate}</p>
              </div>
              <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
                <p className="text-xs text-green-600 font-bold uppercase tracking-wider mb-2">Salary</p>
                <p className="text-lg font-bold text-green-900">{job.salaryRange || 'As per norms'}</p>
              </div>
            </div>

            <div className="prose prose-blue max-w-none">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h3>
              <div className="text-gray-600 leading-relaxed whitespace-pre-wrap mb-10">
                {job.description}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-100">
              <Button size="lg" className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold h-16 rounded-2xl text-lg" asChild disabled={!job.detailsUrl}>
                <Link href={job.detailsUrl || '#'}>Apply Online Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="flex-1 h-16 rounded-2xl font-bold text-lg border-blue-200 text-blue-600" asChild>
                <Link href="/jobs">Back to All Jobs</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500 font-medium italic">
          Disclaimer: Please verify details on official notification before applying.
        </div>
      </div>
    </div>
  );
}
