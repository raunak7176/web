"use client"

import Link from "next/link"
import {
  Calendar,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Cake,
  Briefcase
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
    if (!dateString) return '';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return '';
    }
}

function getTimeAgo(dateInput: any) {
  if (!dateInput) return '';
  try {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : new Date(dateInput.seconds * 1000);
    const now = new Date();
    const diffInMs = now.getTime() - d.getTime();
    if (diffInMs < 0) return 'Just now';
    
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    if (diffInDays === 0) {
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      if (diffInHours === 0) return 'Just now';
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    }
    if (diffInDays < 30) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    const diffInMonths = Math.floor(diffInDays / 30);
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  } catch (e) {
    return '';
  }
}

function formatValue(val: any) {
  if (!val || val === 'N/A' || val === '' || String(val).trim() === '') 
    return 'Check Notification';
  return val;
}

function getCategoryColor(category: string) {
  const cat = (category || '').toLowerCase();
  if (cat.includes('ssc')) return 'border-t-blue-500';
  if (cat.includes('railway')) return 'border-t-green-500';
  if (cat.includes('bank')) return 'border-t-purple-500';
  if (cat.includes('upsc')) return 'border-t-orange-500';
  return 'border-t-slate-300';
}

export function JobCard({ job }: JobCardProps) {
  const applicationEndDate = job.importantDates?.find(d => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || job.lastDate || '';
  const daysRemaining = getDaysRemaining(applicationEndDate);
  const isUrgent = daysRemaining > 0 && daysRemaining <= 7;
  
  const qualificationRaw = job.eligibility?.qualification || (job as any).minQualification;
  const ageLimitRaw = (job.eligibility?.minAge && job.eligibility?.maxAge) 
    ? `${job.eligibility.minAge}-${job.eligibility.maxAge} Years` 
    : (job as any).ageLimit;
  const vacanciesRaw = job.vacancy?.total || (job as any).totalVacancies || (job as any).totalVacancy;

  const timeAgo = getTimeAgo(job.createdAt || job.updatedAt);
  
  // priority check logic
  let statusBadge = null;
  if (job.isNew || (job as any).priority === 'High') {
    statusBadge = <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full uppercase tracking-tighter"><span className="size-2 rounded-full bg-red-600 animate-pulse"></span> NEW</span>;
  } else if (isUrgent) {
    statusBadge = <span className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full uppercase tracking-tighter"><span className="size-2 rounded-full bg-orange-600 animate-pulse"></span> URGENT</span>;
  } else if ((job as any).priority === 'Latest' || daysRemaining > 7) {
    if ((job as any).priority === 'Latest') {
      statusBadge = <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full uppercase tracking-tighter"><span className="size-2 rounded-full bg-green-600"></span> LATEST</span>;
    }
  }

  const postsText = vacanciesRaw ? `${vacanciesRaw} Vacancies` : '';

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[12px] bg-white transition-all duration-300",
        "border border-[#e5e7eb] border-t-[3px]",
        "hover:shadow-lg hover:border-orange-500",
        getCategoryColor(job.category || '')
      )}
    >
      <Link 
        href={`/jobs/${job.slug || job.id}`} 
        className="absolute inset-0 z-0"
        aria-hidden="true"
      />
      
      {/* TOP BAR */}
      <div className="flex justify-between items-start gap-3 p-4 pb-2 relative z-10">
         <Badge variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200 border-none text-[10px] font-bold uppercase tracking-widest rounded-full">
           {job.category || 'Job'}
         </Badge>
         {statusBadge}
      </div>

      {/* TITLE SECTION */}
      <div className="px-4 pb-4 relative z-10">
        <h3 className="text-[15px] font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.5rem] group-hover:text-orange-600 transition-colors">
          {job.title}
        </h3>
        <p className="text-xs font-semibold text-slate-500 mt-1.5 truncate">
          {job.authority || job.organization || 'Organization Not Specified'}
        </p>
      </div>

      {/* INFO GRID (2x2) */}
      <div className="flex-1 px-4 pb-4 relative z-10">
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 bg-slate-50/50 rounded-lg p-3 border border-slate-100">
          
          {/* Posts */}
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5"><Briefcase className="size-3" /> Posts</p>
            <p className="text-xs font-bold text-slate-700 truncate">{formatValue(postsText)}</p>
          </div>

          {/* Qualification */}
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5"><GraduationCap className="size-3" /> Qual</p>
            <p className="text-xs font-bold text-slate-700 truncate">{formatValue(qualificationRaw)}</p>
          </div>

          {/* Age */}
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5"><Cake className="size-3" /> Age</p>
            <p className="text-xs font-bold text-slate-700 truncate">{formatValue(ageLimitRaw)}</p>
          </div>

          {/* Last Date */}
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5"><Calendar className="size-3" /> Last Date</p>
            <p className={cn(
              "text-xs font-bold truncate",
              isUrgent ? "text-red-600" : "text-slate-700"
            )}>
              {formatValue(formatDate(applicationEndDate))}
            </p>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="flex items-center justify-between p-4 pt-0 mt-auto border-t border-slate-50 relative z-10 mt-3">
        <span className="text-[11px] font-medium text-slate-400">
          {timeAgo ? `Posted ${timeAgo}` : ''}
        </span>
        <Button
          size="sm"
          className="h-8 px-3 font-bold rounded-md text-[11px] uppercase tracking-wider bg-orange-500 text-white hover:bg-orange-600 shadow-sm transition-all"
          asChild
        >
          <Link href={`/jobs/${job.slug || job.id}`}>
            View Details <ArrowRight className="size-3 ml-1.5" />
          </Link>
        </Button>
      </div>
    </article>
  )
}
