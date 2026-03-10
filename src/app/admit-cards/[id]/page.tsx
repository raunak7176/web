'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { AdmitCard } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'

import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

import {
  Download,
  ArrowLeft,
  Calendar,
  Building2,
  CreditCard,
  Info,
  MapPin,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'

export default function AdmitCardDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const cardRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'admit_cards', params.id as string)
  }, [db, params.id])

  const { data: card, isLoading } = useDoc<AdmitCard>(cardRef)

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-12">
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    )
  }

  if (!card) {
    return (
      <div className="text-center py-24 font-semibold text-muted-foreground">
        Admit card information not found.
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">

      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/admit-cards">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admit Cards
          </Link>
        </Button>

        {/* Header */}
        <div className="rounded-2xl bg-purple-600 text-white p-8 shadow-lg">

          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            {card.title}
          </h1>

          <div className="flex flex-wrap gap-6 text-purple-100 text-sm">

            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              {card.examName}
            </div>

            {card.examDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Exam Date: {card.examDate}
              </div>
            )}

          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-6">

            {/* Release Details */}
            <div className="bg-card border rounded-xl p-6">

              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <Info className="w-4 h-4 text-primary" />
                Release Details
              </h3>

              <p className="text-sm text-muted-foreground">
                Available from: <span className="font-semibold">{card.releaseDate}</span>
              </p>

              <p className="text-sm text-muted-foreground mt-1">
                Status: <span className="text-green-600 font-semibold">Released</span>
              </p>

            </div>

            {/* Download Section */}
            <div className="bg-card border rounded-xl p-6 text-center">

              <h3 className="font-semibold mb-4">Download Admit Card</h3>

              <Button
                size="lg"
                className="h-14 px-10 text-base"
                asChild
                disabled={!card.downloadUrl}
              >
                <Link href={card.downloadUrl || '#'} target="_blank">
                  <Download className="w-5 h-5 mr-2" />
                  Download Admit Card
                </Link>
              </Button>

              <p className="text-xs text-muted-foreground mt-3">
                Keep your registration number and DOB ready.
              </p>

            </div>

            {/* Instructions */}
            <div className="bg-muted/40 border rounded-xl p-6">

              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                Important Instructions
              </h3>

              <ul className="space-y-2 text-sm text-muted-foreground list-disc ml-5">
                <li>Download and print at least two copies of the admit card.</li>
                <li>Check exam date, timing and venue carefully.</li>
                <li>Carry valid ID proof (Aadhar/Voter/Driving License).</li>
                <li>Reach exam center 60 minutes before reporting time.</li>
              </ul>

            </div>

          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6">

            {/* Exam Info */}
            <div className="bg-card border rounded-xl p-6">

              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-primary" />
                Exam Information
              </h3>

              <div className="space-y-2 text-sm text-muted-foreground">

                <p>
                  Exam Name: <span className="font-semibold">{card.examName}</span>
                </p>

                <p>
                  Category: <span className="font-semibold">{card.category}</span>
                </p>

              </div>

            </div>

            {/* Checklist */}
            <div className="bg-card border rounded-xl p-6">

              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                Exam Day Checklist
              </h3>

              <ul className="space-y-2 text-sm text-muted-foreground list-disc ml-5">
                <li>Admit Card print copy</li>
                <li>Valid photo ID proof</li>
                <li>Passport size photo</li>
                <li>Blue/Black ball pen</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </main>
  )
}
