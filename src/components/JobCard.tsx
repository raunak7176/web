"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Calendar,
  Users,
  MapPin,
  ExternalLink,
  Clock,
  Sparkles,
  ArrowRight,
  Building2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { JobPosting } from "@/lib/types"

interface JobCardProps {
  job: Partial<JobPosting> & { isNew?: boolean; isFeatured?: boolean }
}

function getDaysRemaining(dateString: string): number {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  } catch (e) {
    return 0;
  }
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
  const daysLeft = job.applicationEndDate ? getDaysRemaining(job.applicationEndDate) : 0;
  const isExpired = daysLeft === 0;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300",
        "hover:shadow-lg hover:-translate-y-1",
        job.isFeatured
          ? "border-orange-300 ring-2 ring-orange-100"
          : "border-gray-200"
      )}
    >
      <div className="absolute top-0 h-1.5 w-full bg-gradient-to-r from-primary to-orange-500" />
      
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            {job.isNew && (
              <Badge className="bg-green-100 text-green-700 border-none text-xs">New</Badge>
            )}
             {job.isFeatured && (
              <Badge className="bg-orange-100 text-orange-700 border-none text-xs flex items-center gap-1"><Sparkles className="size-3"/>Featured</Badge>
            )}
          </div>
          {job.applicationEndDate && <DeadlineCountdown dateString={job.applicationEndDate} />}
        </div>
        
        <h3 className="text-base font-bold text-gray-900 leading-snug flex-grow">
          <Link href={`/jobs/${job.id}`}>{job.title}</Link>
        </h3>

        {job.organization && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Building2 className="size-4 shrink-0" />
            <span>{job.organization}</span>
          </div>
        )}
        
        {job.location && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <MapPin className="size-4 shrink-0" />
            <span>{job.location}</span>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs font-semibold"
            asChild
          >
            <Link href={`/jobs/${job.id}`}>
              Details
              <ArrowRight className="size-3 ml-1" />
            </Link>
          </Button>

          <Button
            size="sm"
            className={cn(
              "flex-1 text-xs font-semibold",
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
