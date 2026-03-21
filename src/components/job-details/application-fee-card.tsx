"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BadgeDollarSign } from "lucide-react"
import type { JobPosting } from "@/lib/types"

interface ApplicationFeeCardProps {
  job: JobPosting
}

export function ApplicationFeeCard({ job }: ApplicationFeeCardProps) {
  const feeDetails = [
    { category: 'General / OBC', fee: job.applicationFee?.general },
    { category: 'SC / ST', fee: job.applicationFee?.sc_st },
    { category: 'Female (All Category)', fee: job.applicationFee?.female }
  ].filter(item => typeof item.fee === 'number');

  if (feeDetails.length === 0 && !job.applicationFee?.paymentMode) {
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
                    <TableHead className="text-right">Fee (₹)</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {feeDetails.map((item) => (
                    <TableRow key={item.category}>
                        <TableCell className="font-medium">{item.category}</TableCell>
                        <TableCell className="text-right font-bold text-foreground">₹{item.fee}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </div>
        )}
        {job.applicationFee?.paymentMode &&
            <p className="text-sm text-muted-foreground mt-4">
                <strong>Payment Mode:</strong> {job.applicationFee.paymentMode}
            </p>
        }
      </CardContent>
    </Card>
  )
}
