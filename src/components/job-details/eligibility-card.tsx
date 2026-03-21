"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, BookOpen } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface EligibilityCardProps {
  job: JobPosting
}

export function EligibilityCard({ job }: EligibilityCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Eligibility Criteria</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Age Limit */}
        {job.ageLimit && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <User className="w-5 h-5 mr-2 text-primary" />
              Age Limit
            </h3>
            <div className="text-sm grid grid-cols-2 gap-2 text-muted-foreground">
              <p>Minimum Age: <span className="font-bold text-foreground">{job.ageLimit.min} Years</span></p>
              <p>Maximum Age: <span className="font-bold text-foreground">{job.ageLimit.max} Years</span></p>
            </div>
            {job.ageLimit.relaxation &&
              <p className="text-xs text-muted-foreground/70 mt-2">
                Age relaxation as per government rules. {job.ageLimit.relaxation}
              </p>
            }
          </div>
        )}

        {/* Qualification */}
        {job.qualification && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <BookOpen className="w-5 h-5 mr-2 text-primary" />
              Educational Qualification
            </h3>
            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
              <p>{job.qualification}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
