"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { cn } from "@/lib/utils"

interface JobSummaryCardProps {
  job: JobPosting
}

const formatDate = (dateString?: string) => {
    if (!dateString) return 'Notified Soon';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Notified Soon';
    }
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export function JobSummaryCard({ job }: JobSummaryCardProps) {
    const highlights = [
        { label: "Post Name", value: job.title },
        { label: "Organization", value: job.organization },
        { label: "Total Vacancies", value: job.vacancies?.toString() || 'Not Specified' },
        { label: "Pay Scale / Salary", value: job.salaryRange || 'As per norms' },
        { label: "Qualification", value: job.qualification || 'Varies' },
        { label: "Age Limit", value: job.ageLimit ? `${job.ageLimit.min || '...'} - ${job.ageLimit.max || '...'} Years` : 'As per rules' },
        { label: "Last Date", value: formatDate(job.applicationEndDate), isBold: true, isDestructive: true },
        { label: "Application Mode", value: job.applicationMode || 'Online' },
    ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-2xl font-bold">
          <FileText className="w-6 h-6 mr-3 text-primary" />
          Key Highlights
        </CardTitle>
      </CardHeader>
      <CardContent>
         <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {highlights.map((item) => (
                <tr key={item.label} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-medium text-muted-foreground">{item.label}</td>
                  <td className={cn(
                      "py-3 pl-4 text-right font-semibold text-foreground",
                      item.isBold && "font-bold",
                      item.isDestructive && "text-destructive"
                    )}>
                    {item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
