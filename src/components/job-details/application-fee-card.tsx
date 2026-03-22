"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BadgeDollarSign } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface ApplicationFeeCardProps {
  job: JobPosting
}

export function ApplicationFeeCard({ job }: ApplicationFeeCardProps) {
  const feeDetails = job.applicationFee;

  if (!feeDetails || feeDetails.length === 0) {
      return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
            <BadgeDollarSign className="w-6 h-6 mr-3 text-primary" />
            Application Fee
        </CardTitle>
      </CardHeader>
      <CardContent>
        {feeDetails.length > 0 && (
            <div className="w-full overflow-x-auto rounded-lg border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Fee</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {feeDetails.map((item) => (
                    <TableRow key={item.category}>
                        <TableCell className="font-medium">{item.category}</TableCell>
                        <TableCell className="text-right font-bold text-foreground">
                            {typeof item.fee === 'number' ? `₹${item.fee}` : item.fee}
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </div>
        )}
      </CardContent>
    </Card>
  )
}
