'use client'

import type { JobResult } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Download, FileCheck2, List } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

interface DownloadSectionProps {
  result: JobResult
}

export function DownloadSection({ result }: DownloadSectionProps) {
  const meritListLink = result.links?.find(l => l.title.toLowerCase().includes('merit') || l.title.toLowerCase().includes('result'))?.url;
  const scorecardLink = result.links?.find(l => l.title.toLowerCase().includes('scorecard'))?.url;

  if (!meritListLink && !scorecardLink) {
    return null;
  }

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle>Download Result PDF</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
        {meritListLink && (
          <Button size="lg" className="h-auto py-4 text-base" asChild>
            <Link href={meritListLink} target="_blank">
              <FileCheck2 className="mr-2 h-5 w-5" />
              Download Merit List
            </Link>
          </Button>
        )}
        {scorecardLink && (
          <Button size="lg" className="h-auto py-4 text-base" variant="secondary" asChild>
            <Link href={scorecardLink} target="_blank">
              <Download className="mr-2 h-5 w-5" />
              Download Scorecard
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
