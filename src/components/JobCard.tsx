"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ExternalLink,
  Clock,
  Sparkles,
  ArrowRight,
  Building2,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { JobPosting } from "@/lib/types"

interface JobCardProps {
  job: Partial<JobPosting> & { 
    id: string;
    title: string;
    applicationEndDate: string;
    isNew?: boolean; 
    isFeatured?: boolean;
  }
}

function getDaysRemaining(dateString: string): number {
  if (!dateString) return 0;
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return 0;
  }
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function DeadlineCountdown({ dateString }: { dateString: string }) {
  const [days, setDays] = useState(() => getDaysRemaining(dateString))

  useEffect(() => {
    const interval = setInterval(() => {
      setDays(getDaysRemaining(dateString))
    }, 60000)

    return () => clearInterval(interval)
  }, [dateString])

  const isExpired = days === 0
  const isUrgent = days > 0 && days <= 3

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold",
        isExpired && "bg-gray-100 text-gray-500",
        isUrgent && "bg-red-100 text-red-600 animate-pulse",
        !isExpired && !isUrgent && "bg-blue-100 text-blue-700"
      )}
    >
      <Clock className="size-3" />
      {isExpired ? "Expired" : `${days} days left`}
    </div>
  )
}

export function JobCard({ job }: JobCardProps) {
  const isExpired = getDaysRemaining(job.applicationEndDate) === 0;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300",
        "hover:shadow-lg hover:-translate-y-1 hover:border-secondary",
        job.isFeatured
          ? "border-primary/50 ring-2 ring-primary/10"
          : "border-gray-200/80"
      )}
    >
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            {job.isNew && (
              <Badge className="bg-primary/10 text-primary border-primary/20">New</Badge>
            )}
             {job.isFeatured && (
              <Badge className="bg-primary/10 text-primary border-primary/20 flex items-center gap-1"><Sparkles className="size-3"/>Featured</Badge>
            )}
          </div>
          <DeadlineCountdown dateString={job.applicationEndDate} />
        </div>
        
        <h3 className="text-base font-bold text-foreground leading-snug flex-grow">
          <Link href={`/jobs/${job.slug || job.id}`}>{job.title}</Link>
        </h3>

        {job.organization && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
            <Building2 className="size-4 shrink-0" />
            <span>{job.organization}</span>
          </div>
        )}
        
        {job.location && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <MapPin className="size-4 shrink-0" />
            <span>{job.location}</span>
          </div>
        )}

        <div className="mt-4 pt-4 border-t flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs font-semibold"
            asChild
          >
            <Link href={`/jobs/${job.slug || job.id}`}>
              Details
              <ArrowRight className="size-3 ml-1" />
            </Link>
          </Button>

          <Button
            size="sm"
            className={cn(
              "flex-1 text-xs font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/90",
              isExpired && "opacity-50 pointer-events-none"
            )}
            asChild={!isExpired}
            disabled={isExpired}
          >
            {isExpired ? (
              <span>Closed</span>
            ) : (
              <a href={job.detailsUrl || '#'} target="_blank" rel="noopener noreferrer">
                Apply Now
                <ExternalLink className="size-3 ml-1" />
              </a>
            )}
          </Button>
        </div>
      </div>
    </article>
  )
}
