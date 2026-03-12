"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface JobSummaryCardProps {
  job: JobPosting
}

export function JobSummaryCard({ job }: JobSummaryCardProps) {
    const formatDate = (dateString?: string) => {
    if (!dateString) return 'Notified Soon';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Notified Soon';
    }
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <FileText className="w-5 h-5 mr-2 text-primary" />
          Job Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Department</span>
          <span className="font-semibold text-right">{job.organization}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Total Vacancies</span>
          <span className="font-semibold">{job.vacancies || 'Multiple'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Last Date</span>
          <span className="font-bold text-destructive">{formatDate(job.applicationEndDate)}</span>
        </div>
         <div className="flex justify-between">
          <span className="text-muted-foreground">Qualification</span>
          <span className="font-semibold text-right">{job.qualification || 'Varies'}</span>
        </div>
         <div className="flex justify-between">
          <span className="text-muted-foreground">Salary</span>
          <span className="font-semibold text-right">{job.salaryRange || 'As per norms'}</span>
        </div>
      </CardContent>
    </Card>
  )
}
