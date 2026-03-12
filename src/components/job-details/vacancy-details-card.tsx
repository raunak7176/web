"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { JobPosting } from "@/lib/types"

interface VacancyDetailsCardProps {
  job: JobPosting
}

export function VacancyDetailsCard({ job }: VacancyDetailsCardProps) {
  if (!job.vacancyDetails || job.vacancyDetails.length === 0) {
    return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Vacancy Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Post Name</TableHead>
                <TableHead className="text-center">Total Posts</TableHead>
                <TableHead>Eligibility</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {job.vacancyDetails?.map((vacancy, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{vacancy.postName}</TableCell>
                  <TableCell className="text-center">{vacancy.totalPosts}</TableCell>
                  <TableCell>{vacancy.eligibility}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
