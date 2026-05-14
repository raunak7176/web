'use client';

import React, { useState } from 'react';
import { Share2, Check, Copy, Facebook, MessageSquare, Twitter } from 'lucide-react';
import { Button } from './button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { toast } from 'sonner';

interface ShareButtonProps {
  title: string;
  url?: string;
  className?: string;
  variant?: "outline" | "ghost" | "default" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
  showText?: boolean;
}

export function ShareButton({ 
  title, 
  url, 
  className, 
  variant = "outline", 
  size = "sm",
  showText = true 
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  
  // Use current window location if URL is not provided
  const shareUrl = typeof window !== 'undefined' ? (url ? (url.startsWith('http') ? url : window.location.origin + url) : window.location.href) : '';

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: `Check out this update: ${title}`,
          url: shareUrl,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToSocial = (platform: 'facebook' | 'twitter' | 'whatsapp') => {
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + shareUrl)}`,
    };
    window.open(urls[platform], '_blank');
  };

  // If mobile and Web Share API is available, use it directly for a cleaner experience
  const isMobile = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  
  if (isMobile && typeof navigator !== 'undefined' && navigator.share) {
    return (
      <Button 
        variant={variant} 
        size={size} 
        className={className} 
        onClick={handleShare}
      >
        <Share2 className={`${showText ? 'mr-2' : ''} h-4 w-4`} />
        {showText && "Share"}
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <Share2 className={`${showText ? 'mr-2' : ''} h-4 w-4`} />
          {showText && "Share"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={copyToClipboard} className="cursor-pointer">
          {copied ? <Check className="mr-2 h-4 w-4 text-green-500" /> : <Copy className="mr-2 h-4 w-4" />}
          Copy Link
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => shareToSocial('whatsapp')} className="cursor-pointer">
          <MessageSquare className="mr-2 h-4 w-4 text-green-500" />
          WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => shareToSocial('facebook')} className="cursor-pointer">
          <Facebook className="mr-2 h-4 w-4 text-blue-600" />
          Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => shareToSocial('twitter')} className="cursor-pointer">
          <Twitter className="mr-2 h-4 w-4 text-sky-500" />
          Twitter
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
