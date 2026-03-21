"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface DocumentsCardProps {
  job: JobPosting
}

export function DocumentsCard({ job }: DocumentsCardProps) {
  if (!job.documents || job.documents.length === 0) {
    return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <FileText className="w-6 h-6 mr-3 text-primary" />
            Required Documents
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 list-disc list-inside text-muted-foreground">
            {job.documents.map((doc, index) => (
                <li key={index}>
                    <span className="font-semibold text-foreground">{doc.name}</span>
                    {doc.desc && `: ${doc.desc}`}
                </li>
            ))}
        </ul>
      </CardContent>
    </Card>
  )
}
