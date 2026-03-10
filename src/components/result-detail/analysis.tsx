'use client'

import { Bar, BarChart, CartesianGrid, XAxis, Tooltip } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart } from 'lucide-react'

const chartData = [
  { category: 'GEN', total: 1200 },
  { category: 'OBC', total: 950 },
  { category: 'EWS', total: 450 },
  { category: 'SC', total: 600 },
  { category: 'ST', total: 300 },
]

const chartConfig = {
  total: {
    label: 'Candidates',
    color: 'hsl(var(--primary))',
  },
}

export function Analysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <PieChart className="w-5 h-5 text-primary" />
          Result Analysis
        </CardTitle>
        <CardDescription>Number of candidates selected per category (sample data).</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="total" fill="var(--color-total)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
