"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Briefcase,
  MapPin,
  Users,
  GraduationCap,
  ExternalLink,
  FileDown,
} from "lucide-react"
import { ShareButton } from "@/components/ui/share-button"
import type { JobPosting } from "@/lib/types"

interface JobHeaderProps {
  job: JobPosting
}

export function JobHeader({ job }: JobHeaderProps) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const applyLink =
    job.importantLinks?.find(l => l.title.toLowerCase().includes('apply'))?.url ||
    job.importantLinks?.[0]?.url ||
    '#';
  const notificationLink =
    job.importantLinks?.find(l => l.title.toLowerCase().includes('notification'))?.url || '#';

  return (
    <header className="bg-white rounded-xl sm:rounded-2xl shadow-sm border p-3.5 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4 mb-3.5 sm:mb-6">
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap gap-1.5">
              {job.categories && job.categories.length > 0 ? (
                job.categories.map((cat, index) => (
                  <Badge key={index} variant="secondary" className="text-[10px] sm:text-xs px-2 py-0.5">
                    {cat}
                  </Badge>
                ))
              ) : (
                <Badge className="text-[10px] sm:text-xs px-2 py-0.5">{job.category}</Badge>
              )}
            </div>
            <ShareButton
              title={job.title}
              url={shareUrl}
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-slate-400 hover:text-primary hover:bg-primary/5"
            />
          </div>
          <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-foreground leading-snug">
            {job.title}
          </h1>
          <h2 className="text-xs sm:text-base md:text-lg text-muted-foreground font-semibold mt-0.5 sm:mt-1">
            {job.authority}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2 w-full sm:w-auto shrink-0">
          <Button
            size="default"
            asChild
            className="h-9 sm:h-11 text-xs sm:text-sm font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            <a href={applyLink} target="_blank" rel="noopener noreferrer">
              Apply Now <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5" />
            </a>
          </Button>
          <Button size="default" variant="outline" asChild className="h-9 sm:h-11 text-xs sm:text-sm font-bold">
            <a href={notificationLink} target="_blank" rel="noopener noreferrer">
              Notification <FileDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5" />
            </a>
          </Button>
        </div>
      </div>

      <div className="border-t pt-3 sm:pt-5 grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-3 sm:gap-x-4 sm:gap-y-5 text-xs sm:text-sm">
        <div className="flex items-start gap-2 sm:gap-3">
          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-muted-foreground">Vacancies</p>
            <p className="font-bold text-foreground truncate">{job.vacancy?.total || 'Not Specified'}</p>
          </div>
        </div>

        <div className="flex items-start gap-2 sm:gap-3">
          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-muted-foreground">Location</p>
            <p className="font-bold text-foreground truncate">{job.state || 'All India'}</p>
          </div>
        </div>

        <div className="flex items-start gap-2 sm:gap-3 col-span-2 md:col-span-1">
          <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-muted-foreground">Qualification</p>
            <p className="font-bold text-foreground leading-snug">
              {job.eligibility?.qualification || 'Varies'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 sm:gap-3 col-span-2 md:col-span-1">
          <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs text-muted-foreground">Application Mode</p>
            <p className="font-bold text-foreground">{job.applicationMode || 'Online'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
