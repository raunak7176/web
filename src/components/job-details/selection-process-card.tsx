"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
        <ul className="space-y-3 list-disc list-inside text-muted-foreground">
          {process.map((step, index) => (
            <li key={index}>
              {typeof step === 'string' ? step : "Error: Invalid data for this step."}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
