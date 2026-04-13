'use client';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import Link from 'next/link';

export function JobAlert() {
  const telegramLink = 'https://t.me/truejobsindia_official';

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl border bg-primary/5 px-8 py-10 shadow-sm lg:flex lg:items-center lg:justify-between lg:gap-x-10 lg:px-12">
           <div className="absolute -top-24 -left-24 transform-gpu blur-3xl">
            <div
              className="aspect-[1155/678] w-[72rem] bg-gradient-to-tr from-[#ff9933] to-[#138808] opacity-10"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
          <div className="lg:flex-auto text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Free Job Alerts on Telegram
            </h2>
            <p className="mt-2 text-lg leading-7 text-muted-foreground">
              Join our Telegram channel for instant updates.
            </p>
          </div>
          <div className="mt-8 lg:mt-0 lg:flex-shrink-0">
            <Button asChild size="lg" className="h-14 text-base font-bold bg-[#2AABEE] hover:bg-[#2AABEE]/90 text-white shadow-lg">
                <Link href={telegramLink} target="_blank" rel="noopener noreferrer">
                    <Send className="mr-2 h-5 w-5"/>
                    Join Telegram
                </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
