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
        <CardTitle className="text-lg">Download Links</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Button size="lg" className="h-auto py-3" asChild disabled={!result.detailsUrl}>
          <Link href={result.detailsUrl || '#'} target="_blank">
            <Download className="mr-2 h-4 w-4" />
            <div>
              <p className="font-bold">Result PDF</p>
              <p className="text-xs font-normal">Official Document</p>
            </div>
          </Link>
        </Button>
        <Button size="lg" className="h-auto py-3" variant="secondary" asChild>
           <Link href={'#'} target="_blank">
            <FileCheck2 className="mr-2 h-4 w-4" />
             <div>
              <p className="font-bold">Merit List</p>
              <p className="text-xs font-normal">Qualified Candidates</p>
            </div>
          </Link>
        </Button>
         <Button size="lg" className="h-auto py-3" variant="outline" asChild>
           <Link href={'#'} target="_blank">
            <List className="mr-2 h-4 w-4" />
             <div>
              <p className="font-bold">Cut-off List</p>
              <p className="text-xs font-normal">Category-wise marks</p>
            </div>
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
