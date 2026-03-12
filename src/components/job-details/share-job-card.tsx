"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Share2, Copy, Send, MessageSquare, Facebook, Twitter } from "lucide-react"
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

  const shareJob = (platform: 'whatsapp' | 'telegram' | 'facebook' | 'twitter') => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(document.title);
    let shareUrl = '';

    switch(platform) {
      case 'whatsapp':
        shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
        break;
      case 'telegram':
        shareUrl = `https://t.me/share/url?url=${url}&text=${text}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
    }
    window.open(shareUrl, '_blank');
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
        <Button onClick={() => shareJob('whatsapp')} variant="outline"><MessageSquare className="w-4 h-4 mr-2" /> WhatsApp</Button>
        <Button onClick={() => shareJob('telegram')} variant="outline"><Send className="w-4 h-4 mr-2" /> Telegram</Button>
        <Button onClick={() => shareJob('facebook')} variant="outline"><Facebook className="w-4 h-4 mr-2" /> Facebook</Button>
        <Button onClick={() => shareJob('twitter')} variant="outline"><Twitter className="w-4 h-4 mr-2" /> Twitter</Button>
        <Button onClick={copyLink} variant="outline" className="col-span-2"><Copy className="w-4 h-4 mr-2" /> Copy Link</Button>
      </CardContent>
    </Card>
  )
}
