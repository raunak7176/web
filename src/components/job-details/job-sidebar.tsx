"use client"

import type { JobPosting } from "@/lib/types"
import { ShareJobCard } from "./share-job-card"
import { RelatedJobsCard } from "./related-jobs-card"

interface JobSidebarProps {
  relatedJobs: JobPosting[]
}

export function JobSidebar({ relatedJobs }: JobSidebarProps) {
  return (
    <aside className="space-y-8 lg:sticky lg:top-24">
      <ShareJobCard />
      <RelatedJobsCard relatedJobs={relatedJobs} />
    </aside>
  )
}
