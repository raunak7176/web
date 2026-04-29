"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface JobDescriptionCardProps {
  job: JobPosting
}

export function JobDescriptionCard({ job }: JobDescriptionCardProps) {
  if (!job.description && !job.fullDescription) {
    return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <ClipboardList className="w-6 h-6 mr-3 text-primary" />
            Job Description
        </CardTitle>
      </CardHeader>
      <CardContent>
        {job.fullDescription ? (
          <div 
            className="prose prose-blue max-w-none text-slate-700"
            dangerouslySetInnerHTML={{ __html: job.fullDescription }}
          />
        ) : (
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
            <p>{job.description}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
