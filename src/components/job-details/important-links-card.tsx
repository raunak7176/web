"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Link2 } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

interface ImportantLinksCardProps {
  job: JobPosting
}

export function ImportantLinksCard({ job }: ImportantLinksCardProps) {
    const links = [
        { label: "Apply Online", url: job.detailsUrl, variant: "default" as const },
        { label: "Download Notification", url: job.detailsUrl, variant: "secondary" as const },
        { label: "Official Website", url: job.websiteUrl, variant: "outline" as const },
        { label: "Download Syllabus", url: job.syllabusUrl, variant: "outline" as const },
    ].filter(link => link.url);


  if (links.length === 0) {
      return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <Link2 className="w-6 h-6 mr-3 text-primary" />
            Important Links
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto">
          <Table>
            <TableBody>
              {links.map((link) => (
                <TableRow key={link.label} className="border-b last:border-b-0">
                  <TableCell className="font-medium text-muted-foreground">{link.label}</TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant={link.variant}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        Click Here <ExternalLink className="w-4 h-4 ml-2"/>
                      </a>
                    </Button>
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
