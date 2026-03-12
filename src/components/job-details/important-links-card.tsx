"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface ImportantLinksCardProps {
  job: JobPosting
}

export function ImportantLinksCard({ job }: ImportantLinksCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Important Links</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Button variant="secondary" size="lg" className="h-auto py-4" asChild>
          <a href={job.detailsUrl} target="_blank" rel="noopener noreferrer">
            Apply Online <ExternalLink className="w-4 h-4 ml-2"/>
          </a>
        </Button>
        <Button variant="outline" size="lg" className="h-auto py-4" asChild>
          <a href={job.detailsUrl} target="_blank" rel="noopener noreferrer">
            Download Notification <ExternalLink className="w-4 h-4 ml-2"/>
          </a>
        </Button>
        {job.syllabusUrl && 
          <Button variant="outline" size="lg" className="h-auto py-4" asChild>
            <a href={job.syllabusUrl} target="_blank" rel="noopener noreferrer">
              Download Syllabus <ExternalLink className="w-4 h-4 ml-2"/>
            </a>
          </Button>
        }
      </CardContent>
    </Card>
  )
}
