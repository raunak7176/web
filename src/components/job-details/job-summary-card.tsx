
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
    const qualification = job.eligibility?.qualification || 'Varies';
    const minAge = job.eligibility?.minAge;
    const maxAge = job.eligibility?.maxAge;
    const ageLimit = minAge && maxAge ? `${minAge}-${maxAge} Years` : 'As per rules';

    const highlights = [
        { label: "Job Title", value: job.title },
        { label: "Authority / Organization", value: job.authority },
        { label: "Category", value: job.categories && job.categories.length > 0 ? job.categories.join(', ') : job.category },
        { label: "State", value: job.state },
        { label: "Total Posts", value: job.vacancy?.total?.toString() || 'Not Specified' },
        { label: "Application Mode", value: job.applicationMode || 'Online' },
        { label: "Last Date", value: formatDate(lastDate), isBold: true, isDestructive: true },
        { label: "Qualification", value: qualification },
        { label: "Age Limit", value: ageLimit },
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
                item.value ? (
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
                ) : null
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
