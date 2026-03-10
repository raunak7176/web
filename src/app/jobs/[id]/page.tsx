'use client'

import { useDoc, useFirestore, useMemoFirebase } from '@/firebase'
import { doc } from 'firebase/firestore'
import { JobPosting } from '@/lib/types'
import { useParams } from 'next/navigation'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'

import {
  Calendar,
  Building2,
  MapPin,
  Users,
  Wallet,
  GraduationCap,
  Share2,
  Printer,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react'

export default function JobDetailPage() {
  const params = useParams()
  const db = useFirestore()

  const jobRef = useMemoFirebase(() => {
    if (!db || !params.id) return null
    return doc(db, 'jobs', params.id as string)
  }, [db, params.id])

  const { data: job, isLoading } = useDoc<JobPosting>(jobRef)

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-10">
        <Skeleton className="h-[500px] w-full rounded-xl" />
      </div>
    )
  }

  if (!job) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-bold text-red-500">Job Not Found</h1>
        <Link href="/jobs">
          <Button className="mt-6">Back to Jobs</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto py-10 px-4">

        {/* Back */}
        <Link href="/jobs">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Button>
        </Link>

        {/* Job Header */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">

          <div className="flex justify-between items-start flex-wrap gap-4">

            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {job.title}
              </h1>

              <div className="flex flex-wrap gap-3 text-sm">

                <Badge>{job.organization}</Badge>

                {job.vacancies && (
                  <Badge variant="secondary">
                    {job.vacancies} Vacancies
                  </Badge>
                )}

                {job.location && (
                  <Badge variant="outline">
                    {job.location}
                  </Badge>
                )}

                <Badge variant="outline">
                  Last Date: {job.applicationEndDate}
                </Badge>

              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => window.print()}
              >
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href)
                  alert("Link copied")
                }}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>

          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-8">

            {/* Important Links */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Important Links
              </h2>

              <div className="flex flex-wrap gap-4">

                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600"
                  asChild
                >
                  <a
                    href={job.detailsUrl}
                    target="_blank"
                  >
                    Apply Online
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>

                <Button variant="outline">
                  Download Notification
                </Button>

                <Button variant="outline">
                  Official Website
                </Button>

              </div>
            </div>

            {/* Job Overview */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Job Overview
              </h2>

              <table className="w-full text-sm">

                <tbody className="divide-y">

                  <tr>
                    <td className="py-3 font-semibold">Organization</td>
                    <td>{job.organization}</td>
                  </tr>

                  <tr>
                    <td className="py-3 font-semibold">Post Name</td>
                    <td>{job.title}</td>
                  </tr>

                  <tr>
                    <td className="py-3 font-semibold">Vacancies</td>
                    <td>{job.vacancies || "Not Specified"}</td>
                  </tr>

                  <tr>
                    <td className="py-3 font-semibold">Job Location</td>
                    <td>{job.location}</td>
                  </tr>

                  <tr>
                    <td className="py-3 font-semibold">Salary</td>
                    <td>{job.salaryRange || "As per rules"}</td>
                  </tr>

                  <tr>
                    <td className="py-3 font-semibold">Qualification</td>
                    <td>{job.qualification}</td>
                  </tr>

                </tbody>

              </table>

            </div>

            {/* Important Dates */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Important Dates
              </h2>

              <table className="w-full text-sm">

                <tbody className="divide-y">

                  <tr>
                    <td className="py-3">Application Start</td>
                    <td>{job.applicationStartDate}</td>
                  </tr>

                  <tr>
                    <td className="py-3">Application Last Date</td>
                    <td>{job.applicationEndDate}</td>
                  </tr>

                </tbody>

              </table>

            </div>

            {/* Eligibility */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Eligibility Criteria
              </h2>

              <div className="space-y-3 text-sm">

                <p>
                  <b>Educational Qualification:</b> {job.qualification}
                </p>

                <p>
                  <b>Age Limit:</b> As per government rules
                </p>

              </div>

            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Job Description
              </h2>

              <div className="prose max-w-none whitespace-pre-wrap">
                {job.description}
              </div>

            </div>

          </div>

          {/* SIDEBAR */}
          <div className="space-y-6">

            <div className="bg-white rounded-xl shadow p-6">

              <h3 className="font-bold mb-4">
                Quick Job Info
              </h3>

              <div className="space-y-3 text-sm">

                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  {job.organization}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>

                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {job.vacancies} Posts
                </div>

                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4" />
                  {job.salaryRange || "Govt Pay Scale"}
                </div>

                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  {job.qualification}
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Last Date: {job.applicationEndDate}
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}