'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from "@/hooks/use-toast"
import { Mail } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return;
    
    console.log('Newsletter subscription:', email)
    toast({
      title: "Subscription Successful!",
      description: "You'll now receive the latest job alerts in your inbox.",
    })
    setEmail('')
  }

  return (
    <section className="bg-primary text-primary-foreground py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <div className="inline-block bg-primary-foreground/10 p-4 rounded-2xl mb-6">
            <Mail className="size-8 text-white"/>
        </div>
        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Never Miss an Update
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-base text-primary-foreground/80 md:text-lg">
          Subscribe to our newsletter and get the latest government job alerts delivered directly to your inbox for free.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-14 bg-white/90 text-gray-900 placeholder:text-gray-500 text-base"
            aria-label="Email for newsletter"
          />
          <Button
            type="submit"
            size="lg"
            className="h-14 w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-base shadow-lg"
          >
            Subscribe Now
          </Button>
        </form>
      </div>
    </section>
  )
}
