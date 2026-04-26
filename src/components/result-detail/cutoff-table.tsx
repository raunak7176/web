'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TrendingUp } from 'lucide-react'
import { JobResult } from '@/lib/types'

interface CutoffTableProps {
  result: JobResult;
}

const dummyCutoffs = [
  { category: 'General (UR)', marks: 145.75 },
  { category: 'OBC', marks: 142.50 },
  { category: 'EWS', marks: 140.25 },
  { category: 'SC', marks: 125.00 },
  { category: 'ST', marks: 118.50 },
]

export function CutoffTable({ result }: CutoffTableProps) {
  const cutoffs = result.cutoff && result.cutoff.length > 0 ? result.cutoff : dummyCutoffs;
  
  if (!result.cutoff || result.cutoff.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Official Cut-Off Marks
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden border rounded-lg">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-bold">Category</TableHead>
                <TableHead className="text-right font-bold">Cut-Off Marks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cutoffs.map((item) => (
                <TableRow key={item.category}>
                  <TableCell className="font-medium">{item.category}</TableCell>
                  <TableCell className="text-right font-bold text-primary">{item.marks.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="text-xs text-slate-500 mt-4 italic">*Cut-off marks are for reference only. Please check the official PDF for details.</p>
      </CardContent>
    </Card>
  )
}
