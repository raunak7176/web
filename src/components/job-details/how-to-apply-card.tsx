"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { JobPosting } from "@/lib/types"

interface HowToApplyCardProps {
  job: JobPosting
}

const defaultSteps = [
    "Visit the official website via the link below.",
    "Find the recruitment/advertisement section.",
    "Read the official notification carefully before applying.",
    "Fill out the online application form with accurate details.",
    "Upload scanned copies of required documents (photo, signature, etc.).",
    "Pay the application fee if applicable.",
    "Review and submit the final application form.",
    "Take a printout of the final submitted form for future reference."
]

export function HowToApplyCard({ job }: HowToApplyCardProps) {
  const steps = job.howToApply && Array.isArray(job.howToApply) && job.howToApply.length > 0 
    ? job.howToApply 
    : defaultSteps;
  
  const applyLink = job.importantLinks?.find(l => l.title.toLowerCase().includes('apply'))?.url || job.importantLinks?.[0]?.url || '#';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">How to Apply</CardTitle>
      </CardHeader>
      <CardContent>
        {Array.isArray(steps) ? (
          <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
            {steps.map((step, index) => (
              <li key={index}>
                {typeof step === 'string' ? step : 'Error: Invalid instruction format.'}
              </li>
            ))}
          </ol>
        ) : typeof steps === 'string' ? (
          <p className="text-muted-foreground whitespace-pre-wrap">{steps}</p>
        ) : (
           <p className="text-muted-foreground italic">No instructions available.</p>
        )}
        <Button asChild size="lg" className="mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <a href={applyLink} target="_blank" rel="noopener noreferrer">Apply Online</a>
        </Button>
      </CardContent>
    </Card>
  )
}
