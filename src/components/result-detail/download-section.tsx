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
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle>Download Result PDF</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
        <Button size="lg" className="h-auto py-4 text-base" asChild disabled={!result.detailsUrl}>
          <Link href={result.detailsUrl || '#'} target="_blank">
            <FileCheck2 className="mr-2 h-5 w-5" />
            Download Merit List
          </Link>
        </Button>
        <Button size="lg" className="h-auto py-4 text-base" variant="secondary" asChild>
           <Link href={'#'} target="_blank">
            <Download className="mr-2 h-5 w-5" />
            Download Scorecard
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
