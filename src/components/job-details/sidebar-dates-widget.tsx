"use client"
import type { JobPosting } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock } from "lucide-react"
import Link from 'next/link'
import { cn } from "@/lib/utils"

function getDaysRemaining(dateString: string): number {
    if (!dateString) return 0;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 0;
    }
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export function SidebarDatesWidget({ job }: { job: JobPosting }) {
    const applicationEndDate = job.importantDates?.find(d => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || '';
    const applyLink = job.importantLinks?.find(l => l.title.toLowerCase().includes('apply'))?.url || job.importantLinks?.[0]?.url || '#';

    const daysRemaining = getDaysRemaining(applicationEndDate)
    const isUrgent = daysRemaining > 0 && daysRemaining <= 7;
    const isExpired = daysRemaining === 0;

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Notified Soon';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
          return 'Notified Soon';
        }
        return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    return (
        <Card className={cn(isUrgent && "border-destructive/50 bg-destructive/5", isExpired && "bg-slate-50")}>
            <CardHeader>
                <CardTitle className="flex items-center text-xl">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    Important Dates
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                <div>
                    <p className="text-sm text-muted-foreground">Last Date to Apply</p>
                    <p className={cn("text-lg font-bold", isUrgent && "text-destructive")}>{formatDate(applicationEndDate)}</p>
                </div>
                {!isExpired && (
                     <div className="flex items-center justify-center gap-2 rounded-full px-3 py-1 text-sm font-bold bg-primary/10 text-primary">
                        <Clock className="w-4 h-4" />
                        {daysRemaining} days left to apply
                    </div>
                )}
                {isExpired && (
                    <div className="text-sm font-bold text-muted-foreground p-2 bg-slate-200 rounded-md">Application Closed</div>
                )}
                <Button asChild size="lg" className="w-full" disabled={isExpired}>
                    <Link href={applyLink} target="_blank">Apply Now</Link>
                </Button>
            </CardContent>
        </Card>
    )
}
