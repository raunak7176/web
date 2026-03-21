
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
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
};

export function JobSummaryCard({ job }: JobSummaryCardProps) {
    const lastDate = job.importantDates?.find(d => d.title.toLowerCase().includes('last') || d.title.toLowerCase().includes('end'))?.date;

    const highlights = [
        { label: "Job Title", value: job.title },
        { label: "Authority / Organization", value: job.organization },
        { label: "Category", value: job.category },
        { label: "State", value: job.location },
        { label: "Total Posts", value: job.vacancy?.total?.toString() || 'Not Specified' },
        { label: "Application Mode", value: job.applicationMode || 'Online' },
        { label: "Last Date", value: formatDate(lastDate), isBold: true, isDestructive: true },
        { label: "Qualification", value: job.eligibility?.qualification || 'Varies' },
        { label: "Age Limit", value: job.eligibility ? `${job.eligibility.minAge || '...'} - ${job.eligibility.maxAge || '...'} Years` : 'As per rules' },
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
                  <td className="py-3 pr-4 font-medium text-muted-foreground w-1/3">{item.label}</td>
                  <td className={cn(
                      "py-3 pl-4 text-left font-semibold text-foreground",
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
