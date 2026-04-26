'use client'

import { useParams } from 'next/navigation'
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { JobResult } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, Download } from 'lucide-react'

import { ResultHeader } from '@/components/result-detail/header'
import { QuickResultCheck } from '@/components/result-detail/check-result'
import { ResultOverview } from '@/components/result-detail/overview'
import { CutoffTable } from '@/components/result-detail/cutoff-table'
import { DownloadSection } from '@/components/result-detail/download-section'
import { NextSteps } from '@/components/result-detail/next-steps'
import { ImportantLinks } from '@/components/result-detail/important-links'
import { ShareSection } from '@/components/result-detail/share-section'
import { RelatedResults } from '@/components/result-detail/related-results'

export default function ResultDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const resultRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'results', params.id as string)
  }, [db, params.id])

  const { data: result, isLoading } = useDoc<JobResult>(resultRef)

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-48 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-destructive">Result Not Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">
          The result you are looking for does not exist or may have been moved.
        </p>
        <Button asChild className="mt-6">
          <Link href="/results">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Results
          </Link>
        </Button>
      </div>
    )
  }
  
  const mainLink = result.links?.find(l => l.title.toLowerCase().includes('result') || l.title.toLowerCase().includes('merit'))?.url || result.links?.[0]?.url || '#';

  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <ResultHeader result={result} />
            {result.requiredDetails && Object.keys(result.requiredDetails).length > 0 && <QuickResultCheck result={result} />}
            <DownloadSection result={result} />
            <CutoffTable result={result} />
            <NextSteps result={result} />
            {result.links && result.links.length > 0 && <ImportantLinks result={result} />}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <ResultOverview result={result} />
            <ShareSection />
            <RelatedResults />
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 z-10 lg:hidden p-4 bg-white/80 backdrop-blur-sm border-t">
        <Button className="w-full h-12 text-base" asChild>
          <a href={mainLink} target="_blank" rel="noopener noreferrer">
            <Download className="mr-2 h-4 w-4" /> Download Result PDF
          </a>
        </Button>
      </div>
    </main>
  )
}
