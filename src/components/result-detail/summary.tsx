'use client'

import type { JobResult } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Tag, Calendar, Building2 } from 'lucide-react'

interface ResultSummaryProps {
  result: JobResult
}

export function ResultSummary({ result }: ResultSummaryProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="w-5 h-5 text-primary" />
          Result Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex items-start justify-between">
          <span className="text-muted-foreground flex items-center gap-2"><Building2 className="w-4 h-4"/>Exam Body</span>
          <span className="font-semibold text-right">{result.examName}</span>
        </div>
        <div className="flex items-start justify-between">
          <span className="text-muted-foreground flex items-center gap-2"><Tag className="w-4 h-4"/>Category</span>
          <span className="font-semibold text-right">{result.category}</span>
        </div>
         <div className="flex items-start justify-between">
          <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/>Result Date</span>
          <span className="font-semibold text-right">{new Date(result.resultDate).toLocaleDateString('en-IN')}</span>
        </div>
        <div className="flex items-start justify-between">
          <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/>Posted On</span>
          <span className="font-semibold text-right">{new Date(result.postedDate).toLocaleDateString('en-IN')}</span>
        </div>
      </CardContent>
    </Card>
  )
}
