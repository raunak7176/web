"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ImportantDatesCardProps {
  job: JobPosting
}

export function ImportantDatesCard({ job }: ImportantDatesCardProps) {
  const dates = [
    { label: "Application Start", date: job.applicationStartDate },
    { label: "Last Date to Apply", date: job.applicationEndDate, highlight: true },
    { label: "Admit Card Release", date: undefined }, // Placeholder for future data
    { label: "Exam Date", date: undefined }, // Placeholder for future data
  ].filter(item => item.date);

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
                <tr key={item.label} className="border-b last:border-none">
                  <td className="py-3 pr-4 font-medium text-muted-foreground">{item.label}</td>
                  <td className={cn(
                    "py-3 pl-4 font-bold text-right",
                    item.highlight ? "text-destructive" : "text-foreground"
                  )}>
                    {item.date ? new Date(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Notified Soon'}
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
