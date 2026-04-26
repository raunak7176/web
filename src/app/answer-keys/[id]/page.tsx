
'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { AnswerKey } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'

import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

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
  Laptop,
  AlertTriangle,
  FileQuestion,
  ListOrdered
} from 'lucide-react'

// Main component
export default function AnswerKeyDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const keyRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'answer-keys', params.id as string)
  }, [db, params.id])

  const { data: answerKey, isLoading } = useDoc<AnswerKey>(keyRef)

  const mainDownloadLink = answerKey?.links?.find(l => l.title.toLowerCase().includes('answer key') || l.title.toLowerCase().includes('download'))?.url || answerKey?.links?.[0]?.url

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
  if (!answerKey) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-destructive">Answer Key Not Found</h2>
        <p className="text-muted-foreground mt-2 max-w-md">
          The answer key you are looking for does not exist or may have been moved.
        </p>
        <Button asChild className="mt-6">
          <Link href="/answer-keys">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Answer Keys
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
          <Link href="/answer-keys">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Answer Keys
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
                {/* Header Card */}
                <Card className="overflow-hidden">
                    <CardHeader className="bg-primary text-primary-foreground p-8">
                        {answerKey.summary?.status && (
                             <Badge variant="secondary" className="w-fit mb-4">{answerKey.summary.status.toUpperCase()}</Badge>
                        )}
                        <CardTitle className="text-3xl md:text-4xl font-bold">{answerKey.title}</CardTitle>
                        <p className="text-primary-foreground/80 flex items-center gap-2 pt-2">
                            <Building2 className="w-5 h-5"/>
                            {answerKey.examName}
                        </p>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {mainDownloadLink && (
                           <Button size="lg" className="h-14 text-base sm:col-span-2" asChild>
                              <Link href={mainDownloadLink} target="_blank">
                                <Download className="w-5 h-5 mr-2" /> Download Answer Key
                              </Link>
                            </Button>
                         )}
                         {answerKey.links?.filter(l => !l.title.toLowerCase().includes('answer key') && !l.title.toLowerCase().includes('download')).map(link => (
                             <Button key={link.title} variant="outline" asChild>
                                <Link href={link.url} target="_blank">
                                    {link.title} <ExternalLink className="w-4 h-4 ml-2"/>
                                </Link>
                             </Button>
                         ))}
                    </CardContent>
                </Card>
                
                {/* Objection Details */}
                {answerKey.objection && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><AlertTriangle className="w-6 h-6 text-primary"/>Objection Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {answerKey.objection.process && <p className="text-muted-foreground mb-4">{answerKey.objection.process}</p>}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                {answerKey.objection.startDate && <p><strong className="text-foreground">Start Date:</strong> {new Date(answerKey.objection.startDate).toLocaleDateString('en-IN')}</p>}
                                {answerKey.objection.lastDate && <p><strong className="text-foreground">Last Date:</strong> {new Date(answerKey.objection.lastDate).toLocaleDateString('en-IN')}</p>}
                                {answerKey.objection.fee && <p><strong className="text-foreground">Fee:</strong> {answerKey.objection.fee}</p>}
                                {answerKey.objection.mode && <p><strong className="text-foreground">Mode:</strong> {answerKey.objection.mode}</p>}
                            </div>
                        </CardContent>
                    </Card>
                )}


                {/* Steps to Download */}
                {answerKey.steps && answerKey.steps.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><ListOrdered className="w-6 h-6 text-primary"/>How to Download</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ol className="space-y-3 list-decimal list-inside text-muted-foreground">
                                {answerKey.steps.map((step, index) => (
                                    <li key={index}>
                                        <span className="font-semibold text-foreground">{step.title}: </span>
                                        {step.description}
                                    </li>
                                ))}
                            </ol>
                        </CardContent>
                    </Card>
                )}

                {/* Answer Details */}
                 {answerKey.answerDetails?.data && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><FileQuestion className="w-6 h-6 text-primary"/>Answer Details</CardTitle>
                            <div className="flex gap-4 text-sm text-muted-foreground">
                                {answerKey.answerDetails.shift && <span>Shift: <strong>{answerKey.answerDetails.shift}</strong></span>}
                                {answerKey.answerDetails.paperCode && <span>Paper Code: <strong>{answerKey.answerDetails.paperCode}</strong></span>}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Question No.</TableHead>
                                        <TableHead>Correct Answer</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {answerKey.answerDetails.data.map(item => (
                                        <TableRow key={item.questionNo}>
                                            <TableCell>{item.questionNo}</TableCell>
                                            <TableCell>{item.correctAnswer}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8 lg:sticky lg:top-24">
                 {/* Summary Card */}
                {answerKey.summary && <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3"><Info className="w-6 h-6 text-primary"/>Key Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        {answerKey.summary.examDate && <p className="flex justify-between"><strong>Exam Date:</strong> {new Date(answerKey.summary.examDate).toLocaleDateString('en-IN')}</p>}
                        {answerKey.summary.answerKeyDate && <p className="flex justify-between"><strong>Key Release:</strong> {new Date(answerKey.summary.answerKeyDate).toLocaleDateString('en-IN')}</p>}
                        {answerKey.summary.totalQuestions && <p className="flex justify-between"><strong>Total Questions:</strong> {answerKey.summary.totalQuestions}</p>}
                        {answerKey.summary.mode && <p className="flex justify-between"><strong>Exam Mode:</strong> {answerKey.summary.mode}</p>}
                    </CardContent>
                </Card>}

                {/* Required Details */}
                {answerKey.requiredDetails && Object.values(answerKey.requiredDetails).some(v => v) && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3"><KeyRound className="w-6 h-6 text-primary"/>Details to Download</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm list-disc list-inside">
                                {answerKey.requiredDetails.registrationNumber && <li>Registration Number</li>}
                                {answerKey.requiredDetails.rollNumber && <li>Roll Number</li>}
                                {answerKey.requiredDetails.dob && <li>Date of Birth</li>}
                            </ul>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
      </div>
    </main>
  )
}
