'use client';

import { PortalItem } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Building2, MapPin, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface PortalCardProps {
  item: PortalItem;
}

const categoryStyles: Record<string, string> = {
  jobs: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  results: 'bg-blue-50 text-blue-700 border-blue-100',
  admit_cards: 'bg-purple-50 text-purple-700 border-purple-100',
  'answer-keys': 'bg-orange-50 text-orange-700 border-orange-100',
  syllabus: 'bg-amber-50 text-amber-700 border-amber-100',
  other_exams: 'bg-indigo-50 text-indigo-700 border-indigo-100',
};

export function PortalCard({ item }: PortalCardProps) {
  const styleClass = categoryStyles[item.category] || 'bg-gray-50 text-gray-700 border-gray-100';

  return (
    <Card className="group h-full flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-border/50 bg-white">
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start mb-3">
          <Badge className={`uppercase text-[10px] font-bold tracking-wider rounded-md border ${styleClass}`} variant="outline">
            {item.category.replace('_', ' ')}
          </Badge>
          <div className="flex items-center text-[10px] text-muted-foreground font-medium">
            <Calendar className="w-3 h-3 mr-1" />
            {item.publishDate}
          </div>
        </div>
        <h3 className="font-headline font-bold text-base text-primary leading-tight line-clamp-2 group-hover:text-accent transition-colors">
          {item.title}
        </h3>
      </CardHeader>
      
      <CardContent className="p-5 pt-2 flex-grow">
        {item.organization && (
          <div className="flex items-center text-xs text-muted-foreground mb-2">
            <Building2 className="w-3.5 h-3.5 mr-2 shrink-0" />
            <span className="truncate">{item.organization}</span>
          </div>
        )}
        {item.location && (
          <div className="flex items-center text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 mr-2 shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
        )}
        {!item.location && item.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mt-2 leading-relaxed italic">
            {item.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" className="w-full group/btn font-bold text-xs border-primary/20 text-primary hover:bg-primary hover:text-white transition-all">
          <Link href={item.link || '#'}>
            View Details
            <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
