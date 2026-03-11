'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function JobAlert() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    if (email) {
      toast({
        title: 'Subscription Successful!',
        description: "You'll now receive free government job alerts.",
      });
      e.currentTarget.reset();
    }
  };

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl border bg-primary/5 px-8 py-10 shadow-sm lg:flex lg:items-center lg:gap-x-10 lg:px-12">
           <div className="absolute -top-24 -left-24 transform-gpu blur-3xl">
            <div
              className="aspect-[1155/678] w-[72rem] bg-gradient-to-tr from-[#ff9933] to-[#138808] opacity-10"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
          <div className="lg:flex-auto">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Free Job Alerts
            </h2>
            <p className="mt-2 text-lg leading-7 text-muted-foreground">
              Never miss a government job opportunity again.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="mt-8 lg:mt-0 lg:w-96 lg:flex-shrink-0"
          >
            <div className="relative">
              <Input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Enter your email address"
                className="h-14 rounded-2xl bg-white/80 pr-20 text-base"
              />
              <Button
                type="submit"
                className="absolute top-1/2 right-2 -translate-y-1/2 h-11 w-11 p-0 rounded-xl bg-secondary hover:bg-secondary/90"
                aria-label="Subscribe"
              >
                <Send className="h-5 w-5"/>
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              We respect your privacy. No spam ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
