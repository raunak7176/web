"use client"

import Link from "next/link"
import {
  Calendar,
  Clock,
  ArrowRight,
  Users,
  GraduationCap,
} from "lucide-react"
import { formatDistanceToNow } from 'date-fns'

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { JobPosting } from "@/lib/types"

interface JobCardProps {
  job: JobPosting
}

const getCategoryStyles = (category: string) => {
  const cat = category?.toUpperCase() || 'OTHER';
  if (cat.includes('SSC')) return { color: 'text-blue-600', border: 'border-blue-600', bg: 'bg-blue-50' };
  if (cat.includes('RAILWAY')) return { color: 'text-green-600', border: 'border-green-600', bg: 'bg-green-50' };
  if (cat.includes('BANK')) return { color: 'text-purple-600', border: 'border-purple-600', bg: 'bg-purple-50' };
  if (cat.includes('UPSC')) return { color: 'text-orange-600', border: 'border-orange-600', bg: 'bg-orange-50' };
  if (cat.includes('POLICE')) return { color: 'text-slate-600', border: 'border-slate-600', bg: 'bg-slate-50' };
  if (cat.includes('DEFENCE')) return { color: 'text-indigo-600', border: 'border-indigo-600', bg: 'bg-indigo-50' };
  return { color: 'text-primary', border: 'border-primary', bg: 'bg-primary/5' };
};

const formatDate = (date: any) => {
  if (!date) return 'N/A';
  try {
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    if (isNaN(d.getTime())) return 'N/A';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch (e) {
    return 'N/A';
  }
};

const getTimeAgo = (date: any) => {
  if (!date) return '';
  try {
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    if (isNaN(d.getTime())) return '';
    return formatDistanceToNow(d, { addSuffix: true });
  } catch (e) {
    return '';
  }
};

export function JobCard({ job }: JobCardProps) {
  const styles = getCategoryStyles(job.category);
  const lastDate = job.importantDates?.find(d => d.title.toLowerCase().includes('last') || d.title.toLowerCase().includes('end'))?.date || '';
  
  const isUrgent = (() => {
    if (!lastDate) return false;
    const d = new Date(lastDate);
    const diff = d.getTime() - Date.now();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 && days <= 7;
  })();

  return (
    <article className={cn(
      "group relative flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md h-full",
      "border-l-4",
      styles.border
    )}>
      <div className="p-5 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <span className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
            styles.color,
            styles.bg
          )}>
            {job.category}
          </span>

          {isUrgent ? (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider">
              URGENT
            </span>
          ) : job.isNew ? (
            <div className="flex items-center gap-1.5 bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
              New
            </div>
          ) : null}
        </div>
<<<<<<< HEAD
=======
        
        <h3 className="text-base font-bold text-foreground leading-snug flex-grow">
          <Link href={`/jobs/${job.slug || job.id}`}>{job.title}</Link>
        </h3>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab

        <div className="mb-4">
          <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-primary transition-colors line-clamp-2">
            <Link href={`/jobs/${job.id}`}>{job.title}</Link>
          </h3>
          <p className="text-xs text-gray-500 mt-1 font-medium">{job.authority}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-gray-500 font-medium mb-6">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span>{job.vacancy?.total || (job as any).totalPosts || 'N/A'}</span>
          </div>
          <span className="text-gray-200">|</span>
          <div className="flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
            <span className="line-clamp-1">{job.eligibility?.qualification || (job as any).minQualification || 'Any Degree'}</span>
          </div>
          <span className="text-gray-200">|</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{formatDate(lastDate)}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{getTimeAgo(job.postedDate || job.createdAt)}</span>
          </div>
          
          <Button 
            asChild
            variant="outline" 
            size="sm" 
            className="h-8 text-[11px] font-bold border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white transition-all rounded-md px-4"
          >
<<<<<<< HEAD
            <Link href={`/jobs/${job.id}`}>
              Details <ArrowRight className="w-3 h-3 ml-1" />
=======
            <Link href={`/jobs/${job.slug || job.id}`}>
              Details
              <ArrowRight className="size-3 ml-1" />
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
