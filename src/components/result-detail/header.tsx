'use client'

import type { JobResult } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Calendar, Building2, Download, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ResultHeaderProps {
  result: JobResult
}

export function ResultHeader({ result }: ResultHeaderProps) {
  const examDate = result.summary?.examDate;
  const resultDate = result.summary?.resultDate;
  const mainLink = result.links?.find(l => l.title.toLowerCase().includes('result') || l.title.toLowerCase().includes('merit'))?.url || result.links?.[0]?.url || '#';
  const downloadLink = result.links?.find(l => l.title.toLowerCase().includes('pdf') || l.title.toLowerCase().includes('notification'))?.url || mainLink;

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge className="bg-green-100 text-green-700 border-green-200">RESULT OUT</Badge>
        {result.resultType && <Badge variant="outline">{result.resultType.toUpperCase()}</Badge>}
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight mb-3">
        {result.title}
      </h1>
      <p className="text-base text-slate-600 font-medium mb-6">
        {result.examName}
      </p>
      
      <div className="grid grid-cols-2 gap-4 text-sm mb-8">
        <div className="flex items-center gap-2 text-slate-500">
          <Calendar className="w-4 h-4 text-slate-400" />
          <div>
            <p className="font-semibold">Exam Date</p>
            <p className="text-slate-900 font-bold">{examDate ? new Date(examDate).toLocaleDateString('en-IN') : 'N/A'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Calendar className="w-4 h-4 text-slate-400" />
          <div>
            <p className="font-semibold">Result Date</p>
            <p className="text-slate-900 font-bold">{resultDate ? new Date(resultDate).toLocaleDateString('en-IN') : 'N/A'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button size="lg" className="h-12 text-base bg-green-600 hover:bg-green-700" asChild>
          <a href={mainLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-2"/>
            Check Result
          </a>
        </Button>
        <Button size="lg" variant="outline" className="h-12 text-base border-primary/50 text-primary hover:bg-primary/5 hover:text-primary" asChild>
           <a href={downloadLink} target="_blank" rel="noopener noreferrer">
            <Download className="w-4 h-4 mr-2"/>
            Download PDF
          </a>
        </Button>
      </div>
    </div>
  )
}
