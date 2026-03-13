"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface SelectionProcessCardProps {
  job: JobPosting
}

export function SelectionProcessCard({ job }: SelectionProcessCardProps) {
  const process = job.selectionProcess || [];

  if (process.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Selection Process</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {process.map((step, index) => (
            <li key={index} className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <p className="font-medium text-muted-foreground">
                {typeof step === 'string' ? step : "Error: Invalid data for this step."}
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
