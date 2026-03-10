"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { JobPosting } from "@/lib/types"

interface VacancyDetailsCardProps {
  job: JobPosting
}

export function VacancyDetailsCard({ job }: VacancyDetailsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Vacancy Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Post Name</TableHead>
              <TableHead>Total Posts</TableHead>
              <TableHead>Eligibility</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {job.vacancyDetails?.map((vacancy, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{vacancy.postName}</TableCell>
                <TableCell>{vacancy.totalPosts}</TableCell>
                <TableCell>{vacancy.eligibility}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
