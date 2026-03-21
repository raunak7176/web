"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"
import type { JobPosting } from "@/lib/types"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"


interface EligibilityCardProps {
  job: JobPosting
}

const getValue = (value: string | number | undefined) => {
  return value || "Not Specified";
}

export function EligibilityCard({ job }: EligibilityCardProps) {
  const { eligibility, whoCanApply } = job;

  if (!eligibility && !whoCanApply) {
      return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <GraduationCap className="w-6 h-6 mr-3 text-primary" />
            Eligibility Criteria
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border">
            <Table>
                <TableBody>
                    {eligibility.minAge && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Minimum Age</TableCell>
                            <TableCell className="font-semibold">{getValue(eligibility.minAge)} Years</TableCell>
                        </TableRow>
                    )}
                    {eligibility.maxAge && (
                         <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Maximum Age</TableCell>
                            <TableCell className="font-semibold">{getValue(eligibility.maxAge)} Years</TableCell>
                        </TableRow>
                    )}
                    {eligibility.relaxation && (
                         <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Age Relaxation</TableCell>
                            <TableCell className="font-semibold">{getValue(eligibility.relaxation)}</TableCell>
                        </TableRow>
                    )}
                    {eligibility.qualification && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Educational Qualification</TableCell>
                            <TableCell className="font-semibold">{getValue(eligibility.qualification)}</TableCell>
                        </TableRow>
                    )}
                     {eligibility.extra && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Extra Requirements</TableCell>
                            <TableCell className="font-semibold">{getValue(eligibility.extra)}</TableCell>
                        </TableRow>
                    )}
                    {whoCanApply && (
                         <TableRow className="last:border-none">
                            <TableCell className="font-medium text-muted-foreground">Who Can Apply</TableCell>
                            <TableCell className="font-semibold">{getValue(whoCanApply)}</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  )
}
