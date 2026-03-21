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
    const links = job.importantLinks || [];

  if (links.length === 0) {
      return null;
  }

  const getVariant = (title: string) => {
      if (title.toLowerCase().includes('apply')) return 'default';
      if (title.toLowerCase().includes('notification')) return 'secondary';
      return 'outline';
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
                <TableRow key={link.title} className="border-b last:border-b-0">
                  <TableCell className="font-medium text-muted-foreground">{link.title}</TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant={getVariant(link.title)}>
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
