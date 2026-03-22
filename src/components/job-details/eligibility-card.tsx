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
  const minAge = job.eligibility?.minAge || (job as any).minAge;
  const maxAge = job.eligibility?.maxAge || (job as any).maxAge;
  const relaxation = job.eligibility?.relaxation;
  const qualification = job.eligibility?.qualification || (job as any).minQualification;
  const extra = job.eligibility?.extra || (job as any).additionalEligibility;
  const { whoCanApply } = job;

  const hasAnyData = minAge || maxAge || relaxation || qualification || extra || whoCanApply;

  if (!hasAnyData) {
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
                    {minAge && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Minimum Age</TableCell>
                            <TableCell className="font-semibold">{getValue(minAge)} Years</TableCell>
                        </TableRow>
                    )}
                    {maxAge && (
                         <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Maximum Age</TableCell>
                            <TableCell className="font-semibold">{getValue(maxAge)} Years</TableCell>
                        </TableRow>
                    )}
                    {relaxation && (
                         <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Age Relaxation</TableCell>
                            <TableCell className="font-semibold">{getValue(relaxation)}</TableCell>
                        </TableRow>
                    )}
                    {qualification && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Educational Qualification</TableCell>
                            <TableCell className="font-semibold">{getValue(qualification)}</TableCell>
                        </TableRow>
                    )}
                     {extra && (
                        <TableRow>
                            <TableCell className="font-medium text-muted-foreground">Extra Requirements</TableCell>
                            <TableCell className="font-semibold">{getValue(extra)}</TableCell>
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
