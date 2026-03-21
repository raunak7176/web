"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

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
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const isUrgent = (title: string) => {
      return title.toLowerCase().includes('last') || title.toLowerCase().includes('end');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
          <Calendar className="w-6 h-6 mr-3 text-primary" />
          Important Dates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableBody>
              {dates.map((item) => (
                <TableRow key={item.title} className="last:border-none">
                  <TableCell className="font-medium text-muted-foreground w-1/2">{item.title}</TableCell>
                  <TableCell className={cn(
                    "font-bold text-foreground",
                    isUrgent(item.title) && "text-destructive"
                  )}>
                    {formatDate(item.date)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
