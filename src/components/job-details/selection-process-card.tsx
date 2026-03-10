"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface SelectionProcessCardProps {
  job: JobPosting
}

export function SelectionProcessCard({ job }: SelectionProcessCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Selection Process</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {job.selectionProcess?.map((step, index) => (
            <li key={index} className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
              </div>
              <p className="font-medium">{step}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
