"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BadgeDollarSign, User, BookOpen } from "lucide-react"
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
        {/* Application Fee */}
        {job.applicationFee && (
          <div>
            <h3 className="font-semibold text-lg flex items-center mb-3">
              <BadgeDollarSign className="w-5 h-5 mr-2 text-primary" />
              Application Fee
            </h3>
            <div className="text-sm grid grid-cols-2 gap-2 text-muted-foreground">
              <p>General / OBC: <span className="font-bold text-foreground">₹{job.applicationFee.general || 0}</span></p>
              <p>SC / ST: <span className="font-bold text-foreground">₹{job.applicationFee.sc_st || 0}</span></p>
              <p>Female (All Category): <span className="font-bold text-foreground">₹{job.applicationFee.female || 0}</span></p>
              <p>Payment Mode: <span className="font-bold text-foreground">{job.applicationFee.paymentMode || 'Online'}</span></p>
            </div>
          </div>
        )}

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
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p>{job.qualification}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
