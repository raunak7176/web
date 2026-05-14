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
  const applyLink = job.importantLinks?.find(l => l.title.toLowerCase().includes('apply'))?.url || job.importantLinks?.[0]?.url || '#';
  const notificationLink = job.importantLinks?.find(l => l.title.toLowerCase().includes('notification'))?.url || '#';

  return (
    <header className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <div className="flex flex-wrap gap-2">
              {job.categories && job.categories.length > 0 ? (
                job.categories.map((cat, index) => (
                  <Badge key={index} variant="secondary">{cat}</Badge>
                ))
              ) : (
                <Badge>{job.category}</Badge>
              )}
            </div>
            <ShareButton 
              title={job.title} 
              url={shareUrl} 
              variant="ghost" 
              className="text-slate-400 hover:text-primary hover:bg-primary/5"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">{job.title}</h1>
          <h2 className="text-base md:text-lg text-muted-foreground font-medium mt-1">{job.authority}</h2>
        </div>
        <div className="grid grid-cols-2 gap-2 w-full sm:w-auto shrink-0">
          <Button size="lg" asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <a href={applyLink} target="_blank" rel="noopener noreferrer">
              Apply Now <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
             <a href={notificationLink} target="_blank" rel="noopener noreferrer">
              Notification <FileDown className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t pt-6 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6 text-sm">
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-muted-foreground">Vacancies</p>
            <p className="font-bold text-foreground">{job.vacancy?.total || 'Not Specified'}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-muted-foreground">Location</p>
            <p className="font-bold text-foreground">{job.state}</p>
          </div>
        </div>
         <div className="flex items-start gap-3">
          <GraduationCap className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-muted-foreground">Qualification</p>
            <p className="font-bold text-foreground">{job.eligibility?.qualification || 'Varies'}</p>
          </div>
        </div>
         <div className="flex items-start gap-3">
          <Briefcase className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-muted-foreground">Application Mode</p>
            <p className="font-bold text-foreground">{job.applicationMode || 'Online'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
