"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ImportantDatesCardProps {
  job: JobPosting
}

export function ImportantDatesCard({ job }: ImportantDatesCardProps) {
  const dates = job.importantDates || [];

  if (dates.length === 0) {
    return null;
  }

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
        <CardTitle className="text-2xl font-bold flex items-center">
          <Calendar className="w-6 h-6 mr-3 text-primary" />
          Important Dates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {dates.map((item) => (
                <tr key={item.title} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-medium text-muted-foreground">{item.title}</td>
                  <td className={cn(
                    "py-3 pl-4 font-bold text-right",
                    item.highlight || item.title.toLowerCase().includes('last') ? "text-destructive" : "text-foreground"
                  )}>
                    {formatDate(item.date)}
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
