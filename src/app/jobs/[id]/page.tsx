
'use client';

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { JobPosting } from '@/lib/types';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
    Calendar, 
    Building2, 
    MapPin, 
    Briefcase, 
    Share2, 
    Printer, 
    ArrowLeft, 
    ExternalLink,
    Wallet,
    CalendarCheck,
    CalendarPlus,
    GraduationCap,
    Users
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function JobDetailPage() {
  const params = useParams();
  const db = useFirestore();
  const jobRef = useMemoFirebase(() => {
    if (!db || !params.id) return null;
    return doc(db, 'jobs', params.id as string);
  }, [db, params.id]);

  const { data: job, isLoading } = useDoc<JobPosting>(jobRef);

  const handleShare = async () => {
    if (navigator.share && job) {
      try {
        await navigator.share({
          title: job.title,
          text: `Check out this job opening: ${job.title} at ${job.organization}`,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      } catch (err) {
        alert('Sharing is not supported on this browser. Please copy the link manually.');
      }
    }
  };

  if (isLoading) {
      return (
          <div className="max-w-5xl mx-auto p-4 sm:p-8 md:p-12">
              <Skeleton className="h-8 w-48 mb-8" />
              <Skeleton className="h-[600px] w-full rounded-3xl" />
          </div>
      );
  }

  if (!job) {
    return (
        <div className="text-center py-24 px-4">
            <h1 className="text-2xl font-bold text-destructive mb-4">Job Not Found</h1>
            <p className="text-muted-foreground mb-8">The job you are looking for does not exist or may have been removed.</p>
            <Button asChild>
                <Link href="/jobs"><ArrowLeft /> Back to All Jobs</Link>
            </Button>
        </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
        <div className="max-w-5xl mx-auto py-12 px-4">
            <div className="mb-8">
                <Button variant="ghost" asChild className="text-muted-foreground hover:bg-gray-100">
                    <Link href="/jobs"><ArrowLeft className="w-4 h-4 mr-2" /> Back to All Jobs</Link>
                </Button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-8 md:p-10">
                    <div className="flex justify-between items-start mb-6">
                        <Badge className="bg-blue-50 text-blue-700 border-blue-200 font-bold py-1 px-3 rounded-full text-sm">
                            {job.category}
                        </Badge>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-gray-200" onClick={handleShare}>
                                <Share2 className="w-5 h-5 text-gray-500" />
                            </Button>
                            <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-gray-200" onClick={() => window.print()}>
                                <Printer className="w-5 h-5 text-gray-500" />
                            </Button>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 mb-4 leading-tight">
                        {job.title}
                    </h1>

                    <div className="flex flex-wrap gap-x-6 gap-y-3 text-muted-foreground font-medium mb-8">
                        <div className="flex items-center"><Building2 className="w-5 h-5 mr-2 text-primary" /> {job.organization}</div>
                        <div className="flex items-center"><MapPin className="w-5 h-5 mr-2 text-primary" /> {job.location}</div>
                    </div>

                    <div className="bg-orange-50/50 border border-dashed border-orange-200 rounded-2xl p-6 text-center mb-10">
                        <h2 className="text-lg font-bold text-orange-900 mb-3">Ready to apply?</h2>
                        <p className="text-orange-700 max-w-lg mx-auto mb-6 text-sm">
                            Applications are submitted through the official government portal. Make sure you have all required documents ready.
                        </p>
                        <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-14 px-10 rounded-2xl text-lg shadow-lg shadow-orange-500/20" asChild disabled={!job.detailsUrl}>
                            <a href={job.detailsUrl || '#'} target="_blank" rel="noopener noreferrer">
                                Apply Online Now <ExternalLink className="w-5 h-5 ml-2" />
                            </a>
                        </Button>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <Briefcase className="w-6 h-6 mr-3 text-primary" />
                        Key Job Details
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                        <div className="bg-gray-50/70 border border-gray-200/50 rounded-xl p-5 flex items-start gap-4">
                            <Calendar className="w-7 h-7 text-gray-400 mt-1" />
                            <div>
                                <p className="text-sm font-bold text-gray-500">Posted On</p>
                                <p className="font-bold text-gray-800 text-lg">{job.postedDate}</p>
                            </div>
                        </div>
                        {job.applicationStartDate && (
                           <div className="bg-green-50/70 border border-green-200/50 rounded-xl p-5 flex items-start gap-4">
                                <CalendarPlus className="w-7 h-7 text-green-500 mt-1" />
                                <div>
                                    <p className="text-sm font-bold text-green-700">Application Starts</p>
                                    <p className="font-bold text-green-800 text-lg">{job.applicationStartDate}</p>
                                </div>
                            </div>
                        )}
                        <div className="bg-red-50/70 border border-red-200/50 rounded-xl p-5 flex items-start gap-4">
                            <CalendarCheck className="w-7 h-7 text-red-500 mt-1" />
                            <div>
                                <p className="text-sm font-bold text-red-700">Last Date</p>
                                <p className="font-bold text-red-800 text-lg">{job.applicationEndDate}</p>
                            </div>
                        </div>
                         <div className="bg-indigo-50/70 border border-indigo-200/50 rounded-xl p-5 flex items-start gap-4">
                            <Wallet className="w-7 h-7 text-indigo-500 mt-1" />
                            <div>
                                <p className="text-sm font-bold text-indigo-700">Salary</p>
                                <p className="font-bold text-indigo-800 text-lg">{job.salaryRange || 'As per government norms'}</p>
                            </div>
                        </div>
                        {job.qualification && (
                            <div className="bg-cyan-50/70 border border-cyan-200/50 rounded-xl p-5 flex items-start gap-4">
                                <GraduationCap className="w-7 h-7 text-cyan-500 mt-1" />
                                <div>
                                    <p className="text-sm font-bold text-cyan-700">Qualification</p>
                                    <p className="font-bold text-cyan-800 text-lg">{job.qualification}</p>
                                </div>
                            </div>
                        )}
                        {job.vacancies && (
                            <div className="bg-pink-50/70 border border-pink-200/50 rounded-xl p-5 flex items-start gap-4">
                                <Users className="w-7 h-7 text-pink-500 mt-1" />
                                <div>
                                    <p className="text-sm font-bold text-pink-700">Vacancies</p>
                                    <p className="font-bold text-pink-800 text-lg">{job.vacancies}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Job Description</h2>
                    <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {job.description}
                    </div>
                </div>

                <div className="p-8 md:p-10 border-t border-gray-100 bg-gray-50/50">
                    <p className="text-sm text-center text-gray-500 font-medium italic">
                        Disclaimer: Please verify all details on the official notification before applying. JobCompass Pro is not responsible for any discrepancies.
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
}
