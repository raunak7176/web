'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { TrendingUp } from 'lucide-react'

const dummyCutoffs = [
  { category: 'General (UR)', cutoff: 145.75 },
  { category: 'OBC', cutoff: 142.50 },
  { category: 'EWS', cutoff: 140.25 },
  { category: 'SC', cutoff: 125.00 },
  { category: 'ST', cutoff: 118.50 },
]

export function CutoffTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="w-5 h-5 text-primary" />
          Official Cut-Off Marks
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Cut-Off Marks</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dummyCutoffs.map((item) => (
              <TableRow key={item.category}>
                <TableCell className="font-medium">{item.category}</TableCell>
                <TableCell className="text-right font-bold">{item.cutoff.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-xs text-muted-foreground mt-4 italic">*Cut-off marks are for reference only. Please check the official PDF for details.</p>
      </CardContent>
    </Card>
  )
}
