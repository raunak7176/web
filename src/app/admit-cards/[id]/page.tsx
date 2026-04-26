'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { AdmitCard } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'

import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

import {
  Download,
  ArrowLeft,
  Calendar,
  Building2,
  Info,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ClipboardList,
  KeyRound,
  BookCopy,
  Clock,
  Laptop
} from 'lucide-react'

// Main component
export default function AdmitCardDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const cardRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'admit_cards', params.id as string)
  }, [db, params.id])

  const { data: card, isLoading } = useDoc<AdmitCard>(cardRef)

  const mainDownloadLink = card?.links?.find(l => l.title.toLowerCase().includes('admit card'))?.url || card?.links?.[0]?.url

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-4 md:p-8 lg:p-12">
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Skeleton className="h-48 w-full rounded-2xl" />
                <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
            <div className="lg:col-span-1 space-y-8">
                 <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
        </div>
      </div>
    )
  }

  // Not found state
  if (!card) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-destructive">Admit Card Not Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">
          The admit card you are looking for does not exist or may have been moved.
        </p>
        <Button asChild className="mt-6">
          <Link href="/admit-cards">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Admit Cards
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6 -ml-4">
          <Link href="/admit-cards">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Admit Cards
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
                {/* Header Card */}
                <Card className="overflow-hidden">
                    <CardHeader className="bg-primary text-primary-foreground p-8">
                        {card.summary?.status && (
                             <Badge variant="secondary" className="w-fit mb-4">{card.summary.status.toUpperCase()}</Badge>
                        )}
                        <CardTitle className="text-3xl md:text-4xl font-bold">{card.title}</CardTitle>
                        <p className="text-primary-foreground/80 flex items-center gap-2 pt-2">
                            <Building2 className="w-5 h-5"/>
                            {card.examName}
                        </p>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {mainDownloadLink && (
                           <Button size="lg" className="h-14 text-base sm:col-span-2" asChild>
                              <Link href={mainDownloadLink} target="_blank">
                                <Download className="w-5 h-5 mr-2" /> Download Admit Card
                              </Link>
                            </Button>
                         )}
                         {card.links?.filter(l => !l.title.toLowerCase().includes('admit card')).map(link => (
                             <Button key={link.title} variant="outline" asChild>
                                <Link href={link.url} target="_blank">
                                    {link.title} <ExternalLink className="w-4 h-4 ml-2"/>
                                </Link>
                             </Button>
                         ))}
                    </CardContent>
                </Card>

                {/* Steps to Download */}
                {card.steps && card.steps.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><ClipboardList className="w-6 h-6 text-primary"/>How to Download Admit Card</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                                {card.steps.map((step, index) => (
                                    <li key={index}>
                                        <span className="font-semibold text-foreground">{step.title}: </span>
                                        {step.description}
                                    </li>
                                ))}
                            </ol>
                        </CardContent>
                    </Card>
                )}

                {/* Instructions */}
                 {card.instructions && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><AlertCircle className="w-6 h-6 text-primary"/>Important Instructions</CardTitle>
                        </CardHeader>
                        <CardContent className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                            {card.instructions}
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8 lg:sticky lg:top-24">
                 {/* Summary Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3"><Info className="w-6 h-6 text-primary"/>Exam Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        {card.summary?.examDate && <p className="flex justify-between"><strong>Exam Date:</strong> {new Date(card.summary.examDate).toLocaleDateString('en-IN')}</p>}
                        {card.summary?.admitReleaseDate && <p className="flex justify-between"><strong>Release Date:</strong> {new Date(card.summary.admitReleaseDate).toLocaleDateString('en-IN')}</p>}
                        {card.summary?.cityDate && <p className="flex justify-between"><strong>City Info Date:</strong> {new Date(card.summary.cityDate).toLocaleDateString('en-IN')}</p>}
                        {card.summary?.mode && <p className="flex justify-between"><strong>Exam Mode:</strong> {card.summary.mode}</p>}
                    </CardContent>
                </Card>

                {/* Required Details */}
                {card.requiredDetails && Object.values(card.requiredDetails).some(v => v) && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><KeyRound className="w-6 h-6 text-primary"/>Details to Download</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm list-disc list-inside">
                                {card.requiredDetails.registrationNumber && <li>Registration Number</li>}
                                {card.requiredDetails.rollNumber && <li>Roll Number</li>}
                                {card.requiredDetails.dob && <li>Date of Birth</li>}
                                {card.requiredDetails.password && <li>Password / Security Pin</li>}
                            </ul>
                        </CardContent>
                    </Card>
                )}
                
                {/* Exam Details */}
                {card.examDetails && (
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><BookCopy className="w-6 h-6 text-primary"/>Exam Pattern</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            {card.examDetails.mode && <p className="flex justify-between"><strong>Mode:</strong> {card.examDetails.mode}</p>}
                             {card.examDetails.duration && <p className="flex justify-between"><strong>Duration:</strong> {card.examDetails.duration}</p>}
                             {card.examDetails.totalMarks && <p className="flex justify-between"><strong>Total Marks:</strong> {card.examDetails.totalMarks}</p>}
                             {card.examDetails.negativeMarking && <p className="flex justify-between"><strong>Negative Marking:</strong> {card.examDetails.negativeMarking}</p>}
                             {card.examDetails.subjects && card.examDetails.subjects.length > 0 && <div><strong>Subjects:</strong> <div className="flex flex-wrap gap-1 mt-1">{card.examDetails.subjects.map(s => <Badge key={s} variant="outline">{s}</Badge>)}</div></div>}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
      </div>
    </main>
  )
}
