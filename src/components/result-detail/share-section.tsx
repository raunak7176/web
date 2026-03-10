'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Share2, Copy } from 'lucide-react'

export function ShareSection() {
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  }

  return (
    <Card className="bg-gray-100 border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Share2 className="w-5 h-5 text-primary" />
          Share this Result
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-2">
         <Button onClick={copyLink} variant="outline" className="w-full bg-white">
            <Copy className="mr-2 h-4 w-4" />
            Copy Link
          </Button>
      </CardContent>
    </Card>
  )
}
