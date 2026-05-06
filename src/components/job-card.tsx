"use client"

import Link from "next/link"
import {
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Building2,
  MapPin,
  GraduationCap,
  Cake,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { JobPosting } from "@/lib/types"

interface JobCardProps {
  job: JobPosting
}

function getDaysRemaining(dateString: string): number {
  if (!dateString) return 999;
  try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = date.getTime() - now.getTime();
      return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  } catch {
      return 999;
  }
}

function formatDate(dateString: string) {
    if (!dateString) return 'N/A';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return 'N/A';
    }
}

export function JobCard({ job }: JobCardProps) {
  const applicationEndDate = job.importantDates?.find(d => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || '';
  const daysRemaining = getDaysRemaining(applicationEndDate);
  const isUrgent = daysRemaining > 0 && daysRemaining <= 7;
  const isExpired = daysRemaining === 0;

  const qualification = job.eligibility?.qualification || (job as any).minQualification || 'Not Specified';
  const ageLimit = (job.eligibility?.minAge && job.eligibility?.maxAge) 
    ? `${job.eligibility.minAge}-${job.eligibility.maxAge} Years` 
    : (job as any).ageLimit || 'Check Details';
  const vacancies = job.vacancy?.total || (job as any).totalVacancies || 'Check Details';

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-all duration-300",
        "hover:shadow-xl hover:border-primary/20",
        "border-slate-200 shadow-sm"
      )}
    >
      <Link 
        href={`/jobs/${job.slug || job.id}`} 
        className="absolute inset-0 z-0"
        aria-hidden="true"
      />
      {/* Card Header with Title */}
      <div className="p-5 pb-4 border-b border-slate-50 bg-slate-50/30">
        <div className="flex justify-between items-start gap-3 mb-2">
           <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10 text-[10px] font-bold uppercase tracking-widest">
             {job.category || 'Job'}
           </Badge>
           {job.isNew && (
             <span className="flex items-center gap-1 text-[10px] font-bold text-secondary uppercase tracking-tighter">
                <Sparkles className="size-3 fill-secondary" /> New
             </span>
           )}
        </div>
        <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-primary transition-colors">
          {job.title}
        </h3>
      </div>

      {/* Info Section - The 5 Points */}
      <div className="flex-1 p-5 space-y-4">
        {/* 1. Department/Authority */}
        <div className="flex items-start gap-3">
          <div className="mt-0.5 size-7 rounded bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
            <Building2 className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Department</p>
            <p className="text-xs font-semibold text-slate-700 truncate">{job.authority}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 2. Min Qualification */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 size-7 rounded bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
              <GraduationCap className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Qualification</p>
              <p className="text-xs font-semibold text-slate-700 truncate">{qualification}</p>
            </div>
          </div>

          {/* 3. Total Vacancy */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 size-7 rounded bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
              <Users className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Vacancies</p>
              <p className="text-xs font-semibold text-slate-700 truncate">{vacancies}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 4. Age Limit */}
          <div className="flex items-start gap-3">
            <div className="mt-0.5 size-7 rounded bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
              <Cake className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Age Limit</p>
              <p className="text-xs font-semibold text-slate-700 truncate">{ageLimit}</p>
            </div>
          </div>

          {/* 5. Last Date */}
          <div className="flex items-start gap-3">
            <div className={cn(
              "mt-0.5 size-7 rounded flex items-center justify-center shrink-0",
              isUrgent ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"
            )}>
              <Calendar className="size-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">Last Date</p>
              <p className={cn(
                "text-xs font-semibold truncate",
                isUrgent ? "text-red-600" : "text-slate-700"
              )}>
                {formatDate(applicationEndDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 pt-0">
        <Button
          className={cn(
            "w-full h-10 font-bold rounded-lg text-xs uppercase tracking-widest transition-all duration-300",
            isExpired 
              ? "bg-slate-100 text-slate-400 hover:bg-slate-100" 
              : "bg-primary text-white hover:bg-slate-900 shadow-md hover:shadow-lg"
          )}
          asChild
          disabled={isExpired}
        >
          <Link href={`/jobs/${job.slug || job.id}`}>
            View Full Details
            <ArrowRight className="size-3.5 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </article>
  )
}
