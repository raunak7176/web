"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, ArrowRight } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import Link from 'next/link'

interface RelatedJobsCardProps {
  relatedJobs: JobPosting[]
}

export function RelatedJobsCard({ relatedJobs }: RelatedJobsCardProps) {
  if (relatedJobs.length === 0) {
    return null
  }

  const getEndDate = (job: JobPosting) => {
      const endDate = job.importantDates?.find(d => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date;
      if (!endDate) return 'N/A';
      return new Date(endDate).toLocaleDateString('en-IN');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Briefcase className="w-5 h-5 mr-2 text-primary" />
          Related Jobs
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {relatedJobs.map((job) => (
          <div key={job.id} className="p-3 rounded-lg border hover:bg-slate-50">
            <h4 className="font-semibold text-sm mb-1 line-clamp-2">{job.title}</h4>
            <div className="flex justify-between items-center text-xs">
              <p className="text-muted-foreground">Last Date: {getEndDate(job)}</p>
              <Button variant="link" size="sm" asChild className="h-auto p-0 text-primary">
                <Link href={`/jobs/${job.id}`}>View <ArrowRight className="w-3 h-3 ml-1" /></Link>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
