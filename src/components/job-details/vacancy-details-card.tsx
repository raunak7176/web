"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface VacancyDetailsCardProps {
  job: JobPosting
}

export function VacancyDetailsCard({ job }: VacancyDetailsCardProps) {
  if (!job.vacancy || !job.vacancy.posts || job.vacancy.posts.length === 0) {
    return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <Users className="w-6 h-6 mr-3 text-primary" />
            Vacancy Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        {job.vacancy.total && (
          <div className="mb-4">
            <h4 className="text-lg font-bold text-center text-primary bg-primary/10 p-3 rounded-lg">
              Total Posts: {job.vacancy.total.toLocaleString('en-IN')}
            </h4>
          </div>
        )}
        <div className="w-full overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Post Name</TableHead>
                <TableHead className="text-center">Total Posts</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {job.vacancy.posts?.map((vacancy, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{vacancy.name}</TableCell>
                  <TableCell className="text-center font-semibold">{vacancy.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
