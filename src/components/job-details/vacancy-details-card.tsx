"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface VacancyDetailsCardProps {
  job: JobPosting
}

export function VacancyDetailsCard({ job }: VacancyDetailsCardProps) {
  if (!job.vacancy) {
    return null;
  }
  
  const hasPosts = job.vacancy.posts && job.vacancy.posts.length > 0;
  const hasCategoryWise = job.vacancy.categoryWise && job.vacancy.categoryWise.length > 0;

  if (!job.vacancy.total && !hasPosts && !hasCategoryWise) {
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
      <CardContent className="space-y-6">
        {job.vacancy.total && (
          <div>
            <h4 className="text-lg font-bold text-center text-primary bg-primary/10 p-3 rounded-lg">
              Total Posts: {job.vacancy.total.toLocaleString('en-IN')}
            </h4>
          </div>
        )}
        {hasPosts && (
          <div>
            <h3 className="font-semibold text-lg mb-2">Post-wise Vacancy</h3>
            <div className="w-full overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Post Name</TableHead>
                    <TableHead className="text-center">Total Posts</TableHead>
                    {job.vacancy.posts?.some(v => v.eligibility) && <TableHead>Eligibility</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {job.vacancy.posts?.map((vacancy, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{vacancy.name}</TableCell>
                      <TableCell className="text-center font-semibold">{vacancy.count}</TableCell>
                      {job.vacancy.posts?.some(v => v.eligibility) && (
                        <TableCell className="text-sm">{vacancy.eligibility || '-'}</TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
        {hasCategoryWise && (
          <div>
            <h3 className="font-semibold text-lg mb-2">Category-wise Vacancy</h3>
            <div className="w-full overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-center">Posts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {job.vacancy.categoryWise?.map((cat, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{cat.category}</TableCell>
                      <TableCell className="text-center font-semibold">{cat.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
