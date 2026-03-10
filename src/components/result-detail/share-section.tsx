'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Share2, Copy, Send, Facebook } from 'lucide-react'
import { useToast } from "@/hooks/use-toast"

export function ShareSection() {
  const { toast } = useToast()

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: 'Link Copied!',
      description: 'Result page link has been copied to your clipboard.',
    })
  }
  
  return (
    <Card className="bg-slate-100 border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Share2 className="w-5 h-5 mr-2 text-primary" />
          Share this Result
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Button onClick={copyLink} variant="outline" className="bg-white"><Send className="w-4 h-4 mr-2" /> Telegram</Button>
        <Button onClick={copyLink} variant="outline" className="bg-white"><Facebook className="w-4 h-4 mr-2" /> Facebook</Button>
        <Button onClick={copyLink} variant="outline" className="col-span-2 bg-white"><Copy className="w-4 h-4 mr-2" /> Copy Link</Button>
      </CardContent>
    </Card>
  )
}
