"use client"

import type { JobPosting } from "@/lib/types"
import { ShareJobCard } from "./share-job-card"
import { RelatedJobsCard } from "./related-jobs-card"
import { JobSummaryCard } from "./job-summary-card"

interface JobSidebarProps {
  job: JobPosting,
  relatedJobs: JobPosting[]
}

export function JobSidebar({ job, relatedJobs }: JobSidebarProps) {
  return (
    <aside className="space-y-8 lg:sticky lg:top-24">
      <JobSummaryCard job={job} />
      <ShareJobCard />
      <RelatedJobsCard relatedJobs={relatedJobs} />
    </aside>
  )
}
