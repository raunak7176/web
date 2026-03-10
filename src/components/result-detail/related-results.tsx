'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, List } from 'lucide-react'
import Link from 'next/link'

const related = [
  { title: 'SSC CGL Tier 1 Result 2023', href: '#' },
  { title: 'IBPS PO Prelims Result 2023', href: '#' },
  { title: 'RRB NTPC Final Result', href: '#' },
]

export function RelatedResults() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <List className="w-5 h-5 text-primary"/>
          Related Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {related.map((item) => (
          <Link key={item.title} href={item.href} className="group flex items-center justify-between text-sm p-2 -m-2 rounded-md hover:bg-accent">
            <span className="font-medium text-muted-foreground group-hover:text-primary">{item.title}</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground/50 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
