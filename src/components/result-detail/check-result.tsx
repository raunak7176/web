'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'
import { JobResult } from '@/lib/types'

interface QuickResultCheckProps {
  result: JobResult
}

export function QuickResultCheck({ result }: QuickResultCheckProps) {
  const { requiredDetails } = result;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Check Your Result</CardTitle>
        <CardDescription>Enter your details below to view your individual result or scorecard.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          {requiredDetails?.rollNumber && (
            <div className="space-y-2">
              <Label htmlFor="rollNumber">Roll Number / Reg. No.</Label>
              <Input id="rollNumber" placeholder="Enter your roll number" className="h-12" />
            </div>
          )}
          {requiredDetails?.dob && (
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" className="h-12" />
            </div>
          )}
          <div className="md:col-span-2">
            <Button type="submit" className="h-12 w-full text-base bg-green-600 hover:bg-green-700">
              <Search className="mr-2 h-4 w-4"/>
              Check Result
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
