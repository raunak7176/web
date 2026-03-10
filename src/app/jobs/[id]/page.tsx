'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { JobPosting } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'

import {
  Calendar,
  Building2,
  MapPin,
  Users,
  Wallet,
  GraduationCap,
  Share2,
  ArrowLeft,
  ExternalLink,
  Clock,
  Info
} from 'lucide-react'

export default function JobDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const jobRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'jobs', params.id as string)
  }, [db, params.id])

  const { data: job, isLoading } = useDoc<JobPosting>(jobRef)

  const shareJob = () => {
    if (navigator.share) {
      navigator.share({
        title: job?.title,
        text: `Check out this job: ${job?.title}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Job link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-8 space-y-8">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-48 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-destructive">Job Not Found</h2>
        <p className="text-muted-foreground mt-2">The job you are looking for does not exist or may have been moved.</p>
        <Button asChild className="mt-6">
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Jobs
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        
        <Button variant="ghost" asChild className="mb-4 -ml-4 text-muted-foreground hover:text-primary">
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Jobs
          </Link>
        </Button>

        <header className="bg-white rounded-2xl shadow-sm border p-8 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">{job.category}</Badge>
              <h1 className="text-3xl font-bold text-foreground mb-3">{job.title}</h1>
              <div className="flex items-center gap-4 text-muted-foreground text-sm">
                <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-primary" /> {job.organization}</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {job.location}</div>
              </div>
            </div>
            <div className="flex-shrink-0 flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                <Button onClick={shareJob} variant="outline"><Share2 className="w-4 h-4 mr-2" /> Share Job</Button>
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-slate-100 px-3 py-1.5 rounded-lg w-full sm:w-auto justify-center">
                    <Clock className="w-4 h-4" />
                    <span>Last Date: {job.applicationEndDate}</span>
                </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-emerald-50 border-2 border-dashed border-secondary/30 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-secondary-dark mb-2">Ready to apply?</h3>
                <p className="text-secondary/80 mb-6 max-w-md mx-auto">Applications are submitted through the official government portal. Make sure you have all required documents ready.</p>
                <Button size="lg" className="h-14 px-10 text-base bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
                    <a href={job.detailsUrl} target="_blank" rel="noopener noreferrer">
                        Apply Online Now <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                </Button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border p-8 md:p-10">
              <h2 className="text-2xl font-bold text-foreground mb-6">Job Description</h2>
              <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                <p>{job.description}</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center"><Info className="w-5 h-5 mr-2 text-primary"/> Key Job Details</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-center"><span className="text-muted-foreground">Posted On</span> <span className="font-semibold">{job.postedDate}</span></li>
                    {job.applicationStartDate && <li className="flex justify-between items-center"><span className="text-muted-foreground">Apply Start</span> <span className="font-semibold">{job.applicationStartDate}</span></li>}
                    <li className="flex justify-between items-center"><span className="text-muted-foreground">Last Date</span> <span className="font-semibold text-destructive">{job.applicationEndDate}</span></li>
                    <li className="flex justify-between items-center"><span className="text-muted-foreground">Salary</span> <span className="font-semibold">{job.salaryRange || 'As per norms'}</span></li>
                    {job.vacancies && <li className="flex justify-between items-center"><span className="text-muted-foreground">Vacancies</span> <Badge variant="secondary">{job.vacancies}</Badge></li>}
                    {job.qualification && <li className="flex justify-between items-center"><span className="text-muted-foreground">Qualification</span> <span className="font-semibold text-right">{job.qualification}</span></li>}
                </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-muted-foreground">
          <p>Disclaimer: Please verify all details on the official job notification before applying.</p>
        </div>

      </div>
    </div>
  )
}
