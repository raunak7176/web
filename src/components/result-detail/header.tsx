'use client'

import type { JobResult } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Calendar, Building2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '../ui/button'

interface ResultHeaderProps {
  result: JobResult
}

export function ResultHeader({ result }: ResultHeaderProps) {
  return (
    <div className="mb-8">
      <Button variant="ghost" asChild className="mb-4 -ml-4 text-muted-foreground hover:text-primary">
        <Link href="/results">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to All Results
        </Link>
      </Button>
      <div className="rounded-2xl bg-blue-600 text-white p-8 shadow-lg shadow-blue-500/20">
        <Badge className="bg-white/10 text-white border-none uppercase text-xs tracking-wider mb-4">
          Result Declared
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
          {result.title}
        </h1>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-blue-100/90 text-sm">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span>{result.examName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>
              Declared on: {new Date(result.resultDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
