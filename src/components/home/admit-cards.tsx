'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AdmitCard } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface AdmitCardsProps {
  admitCards: AdmitCard[] | null;
  isLoading: boolean;
}

export function AdmitCards({ admitCards, isLoading }: AdmitCardsProps) {
  if (isLoading) {
    return (
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Download Admit Cards
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Get your hall tickets for upcoming exams without any hassle.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-60 rounded-xl" />)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Download Admit Cards
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Get your hall tickets for upcoming exams without any hassle.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {admitCards && admitCards.map((card) => (
            <Card
              key={card.id}
              className="flex flex-col justify-between"
            >
              <CardHeader>
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {card.examDate && <div className="mb-4 flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>Exam Date: {new Date(card.examDate).toLocaleDateString('en-IN')}</span>
                </div>}
                <Button className="w-full bg-secondary hover:bg-secondary/90" asChild>
                  <a href={card.downloadUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download Admit Card
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/admit-cards">
              View All Admit Cards <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
