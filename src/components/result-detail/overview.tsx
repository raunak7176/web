'use client'

import type { JobResult } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Building2, Users, CheckSquare, Laptop } from 'lucide-react'

interface ResultOverviewProps {
  result: JobResult
}

export function ResultOverview({ result }: ResultOverviewProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <FileText className="w-5 h-5 mr-2 text-primary" />
          Result Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex justify-between items-start">
          <span className="text-slate-500 flex items-center gap-2"><Building2 className="w-4 h-4"/>Authority</span>
          <span className="font-semibold text-right text-slate-800">{result.organization || result.examName}</span>
        </div>
         <div className="flex justify-between items-start">
          <span className="text-slate-500 flex items-center gap-2"><Users className="w-4 h-4"/>Appeared</span>
          <span className="font-semibold text-right text-slate-800">{result.summary?.totalAppeared?.toLocaleString('en-IN') || 'N/A'}</span>
        </div>
        <div className="flex justify-between items-start">
          <span className="text-slate-500 flex items-center gap-2"><CheckSquare className="w-4 h-4"/>Passed</span>
          <span className="font-semibold text-right text-slate-800">{result.summary?.totalPassed?.toLocaleString('en-IN') || 'N/A'}</span>
        </div>
      </CardContent>
    </Card>
  )
}
