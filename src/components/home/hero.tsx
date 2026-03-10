'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 sm:pt-24 lg:pt-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-green-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Find Latest Government Jobs in India
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Get fast updates on government jobs, results, admit cards and exams.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <form className="rounded-xl border bg-white p-3 shadow-lg sm:flex sm:items-center sm:gap-2">
            <div className="flex-1">
              <label htmlFor="job-search" className="sr-only">
                Search job title
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="job-search"
                  name="job-search"
                  placeholder="Search job title"
                  className="h-12 border-0 pl-10 ring-0 focus-visible:ring-transparent"
                />
              </div>
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:mt-0 sm:flex sm:flex-shrink-0 sm:items-center">
              <Select>
                <SelectTrigger className="h-12 w-full border-0 bg-gray-50 text-muted-foreground sm:w-auto">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ssc">SSC</SelectItem>
                  <SelectItem value="railway">Railway</SelectItem>
                  <SelectItem value="banking">Banking</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="h-12 w-full border-0 bg-gray-50 text-muted-foreground sm:w-auto">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="submit"
                className="h-12 w-full bg-secondary text-base font-semibold text-secondary-foreground hover:bg-secondary/90 sm:w-auto"
              >
                <Search className="mr-2 h-5 w-5 sm:hidden" />
                Search
              </Button>
            </div>
          </form>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#latest-jobs">Browse Latest Jobs</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#latest-results">Check Results</a>
          </Button>
        </div>
        <div className="relative mt-16 h-64 sm:h-80 lg:mt-24 lg:h-96">
          <Image
            src="https://picsum.photos/seed/gov-building/1200/400"
            alt="Government building illustration"
            layout="fill"
            objectFit="contain"
            className="opacity-20"
            data-ai-hint="government building illustration"
          />
        </div>
      </div>
    </section>
  );
}
