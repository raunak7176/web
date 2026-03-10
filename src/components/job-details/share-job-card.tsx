"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Share2, Copy, Send, Facebook } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function ShareJobCard() {
  const { toast } = useToast()

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: 'Link Copied!',
      description: 'Job posting link has been copied to your clipboard.',
    })
  }

  const shareJob = () => {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        text: `Check out this job: ${document.title}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      copyLink();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Share2 className="w-5 h-5 mr-2 text-primary" />
          Share This Job
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Button onClick={shareJob} variant="outline"><Send className="w-4 h-4 mr-2" /> Telegram</Button>
        <Button onClick={shareJob} variant="outline"><Facebook className="w-4 h-4 mr-2" /> Facebook</Button>
        <Button onClick={copyLink} variant="outline" className="col-span-2"><Copy className="w-4 h-4 mr-2" /> Copy Link</Button>
      </CardContent>
    </Card>
  )
}
