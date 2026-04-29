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

  const qualification = job.eligibility?.qualification || (job as any).minQualification;
  const minAge = job.eligibility?.minAge || (job as any).minAge;
  const maxAge = job.eligibility?.maxAge || (job as any).maxAge;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300",
        "hover:shadow-lg hover:-translate-y-1",
        "border-t-4",
        job.isFeatured ? "border-primary/50 ring-2 ring-primary/10 border-t-primary" : "border-gray-200/80 border-t-accent"
      )}
    >
      <div className="flex flex-1 flex-col p-5">
        
        {/* TOP SECTION */}
        <div className="flex items-start justify-between gap-4 mb-4">
            <h3 className="text-base font-bold text-foreground leading-tight flex-grow pr-4">
                {job.title}
            </h3>
            <div className="flex-shrink-0 text-right">
                <div className="flex items-center justify-end gap-2 text-xs font-semibold text-muted-foreground">
                    <Calendar className="size-3.5"/>
                    <span>{formatDate(applicationEndDate)}</span>
                </div>
                 {!isExpired && (
                    <div className={cn(
                        "mt-1 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold",
                        isUrgent ? "bg-red-100 text-red-600 animate-pulse" : "bg-green-100 text-green-700"
                    )}>
                        <Clock className="size-3" />
                        {`${daysRemaining} days left`}
                    </div>
                )}
                 {isExpired && (
                    <div className={cn(
                        "mt-1 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold bg-slate-200 text-slate-600"
                    )}>
                        <Clock className="size-3" />
                        Closed
                    </div>
                 )}
            </div>
        </div>

        {/* MIDDLE SECTION - Badges */}
        <div className="flex items-center gap-2 mb-4">
          {job.isNew && (
            <Badge variant="outline" className="text-primary border-primary/30">New</Badge>
          )}
          {job.isFeatured && (
            <Badge variant="outline" className="text-amber-600 border-amber-500/30 flex items-center gap-1"><Sparkles className="size-3"/>Featured</Badge>
          )}
        </div>
        
        <div className="my-auto">
            {/* BOTTOM SECTION - Key Details Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm mb-5">
                {qualification && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                        <GraduationCap className="size-4 shrink-0 mt-0.5 text-primary/70" />
                        <div>
                            <p className="text-xs">Qualification</p>
                            <p className="font-semibold text-foreground">{qualification}</p>
                        </div>
                    </div>
                )}
                {job.authority && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                        <Building2 className="size-4 shrink-0 mt-0.5 text-primary/70" />
                         <div>
                            <p className="text-xs">Authority</p>
                            <p className="font-semibold text-foreground line-clamp-2">{job.authority}</p>
                        </div>
                    </div>
                )}
                {job.state && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                        <MapPin className="size-4 shrink-0 mt-0.5 text-primary/70" />
                         <div>
                            <p className="text-xs">Location</p>
                            <p className="font-semibold text-foreground">{job.state}</p>
                        </div>
                    </div>
                )}
                 {minAge && maxAge && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                        <Cake className="size-4 shrink-0 mt-0.5 text-primary/70" />
                         <div>
                            <p className="text-xs">Age Limit</p>
                            <p className="font-semibold text-foreground">{minAge}-{maxAge} Years</p>
                        </div>
                    </div>
                )}
                {job.vacancy?.total && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                        <Users className="size-4 shrink-0 mt-0.5 text-primary/70" />
                         <div>
                            <p className="text-xs">Vacancies</p>
                            <p className="font-semibold text-foreground">{job.vacancy.total}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* ACTION BUTTON */}
      <div className="p-5 pt-0 mt-auto">
         <Button
            className="w-full font-bold bg-gradient-to-r from-accent to-secondary text-white transition-all duration-300 hover:shadow-lg hover:from-accent/90 hover:to-secondary/90 disabled:from-gray-400 disabled:to-gray-500 disabled:bg-none disabled:bg-gray-400"
            asChild
            disabled={isExpired}
          >
            <Link href={`/jobs/${job.slug || job.id}`}>
              View Details
              <ArrowRight className="size-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
      </div>
    </article>
  )
}
