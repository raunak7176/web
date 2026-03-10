'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function JobAlert() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Subscription Successful!',
      description: "You'll now receive free government job alerts.",
    });
  };

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-2xl border bg-primary/5 px-6 py-20 text-center shadow-sm sm:px-16">
          <div className="mx-auto max-w-2xl">
            <Mail className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Free Government Job Alerts
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Subscribe to our newsletter and never miss an opportunity.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col items-center gap-4 sm:flex-row"
            >
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <Input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Enter your email"
                className="h-12 flex-auto"
              />
              <Button
                type="submit"
                className="h-12 w-full bg-secondary px-8 text-base font-semibold text-secondary-foreground sm:w-auto"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
