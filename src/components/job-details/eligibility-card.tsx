"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, BookOpen, Globe } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface EligibilityCardProps {
  job: JobPosting
}

export function EligibilityCard({ job }: EligibilityCardProps) {
  if (!job.eligibility && !job.whoCanApply) {
      return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Eligibility Criteria</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Age Limit */}
        {(job.eligibility.minAge || job.eligibility.maxAge) && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <User className="w-5 h-5 mr-2 text-primary" />
              Age Limit
            </h3>
            <div className="text-sm grid grid-cols-2 gap-2 text-muted-foreground">
              <p>Minimum Age: <span className="font-bold text-foreground">{job.eligibility.minAge || 'N/A'} Years</span></p>
              <p>Maximum Age: <span className="font-bold text-foreground">{job.eligibility.maxAge || 'N/A'} Years</span></p>
            </div>
            {job.eligibility.relaxation &&
              <p className="text-xs text-muted-foreground/70 mt-2">
                Age relaxation as per government rules. {job.eligibility.relaxation}
              </p>
            }
          </div>
        )}

        {/* Qualification */}
        {job.eligibility.qualification && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <BookOpen className="w-5 h-5 mr-2 text-primary" />
              Educational Qualification
            </h3>
            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
              <p>{job.eligibility.qualification}</p>
              {job.eligibility.extra && <p className="mt-2 text-sm"><strong>Extra:</strong> {job.eligibility.extra}</p>}
            </div>
          </div>
        )}

        {/* Who Can Apply */}
        {job.whoCanApply && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <Globe className="w-5 h-5 mr-2 text-primary" />
              Who Can Apply
            </h3>
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p>{job.whoCanApply}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
