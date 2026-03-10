'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search } from 'lucide-react'

export function CheckResult() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Check Your Result</CardTitle>
        <CardDescription>Enter your Roll Number to see your individual result.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col sm:flex-row items-end gap-4">
          <div className="w-full space-y-2">
            <Label htmlFor="rollNumber">Roll Number / Registration No.</Label>
            <Input id="rollNumber" placeholder="Enter your roll number" className="h-12" />
          </div>
          <Button type="submit" className="h-12 w-full sm:w-auto">
            <Search className="mr-2 h-4 w-4"/>
            Search
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
