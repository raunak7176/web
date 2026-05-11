'use client';

import { PortalItem } from '@/lib/types';
<<<<<<< HEAD
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Building2, MapPin, ChevronRight, Clock, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
=======
import { UpdateCard } from './update-card';
>>>>>>> 814635aa7cf5838895836361524668522dc318ab

interface PortalCardProps {
  item: PortalItem;
}

<<<<<<< HEAD
const getCategoryStyles = (category: string) => {
  const cat = category?.toLowerCase() || 'other';
  if (cat.includes('job')) return { color: 'text-emerald-600', border: 'border-emerald-600', bg: 'bg-emerald-50' };
  if (cat.includes('result')) return { color: 'text-blue-600', border: 'border-blue-600', bg: 'bg-blue-50' };
  if (cat.includes('admit')) return { color: 'text-purple-600', border: 'border-purple-600', bg: 'bg-purple-50' };
  if (cat.includes('answer')) return { color: 'text-orange-600', border: 'border-orange-600', bg: 'bg-orange-50' };
  if (cat.includes('syllabus')) return { color: 'text-amber-600', border: 'border-amber-600', bg: 'bg-amber-50' };
  if (cat.includes('other') || cat.includes('exam')) return { color: 'text-indigo-600', border: 'border-indigo-600', bg: 'bg-indigo-50' };
  return { color: 'text-primary', border: 'border-primary', bg: 'bg-primary/5' };
};

const toDate = (date: any): Date | null => {
  if (!date) return null;
  try {
    const d = date.seconds ? new Date(date.seconds * 1000) : new Date(date);
    return isNaN(d.getTime()) ? null : d;
  } catch (e) {
    return null;
  }
};

const isNew = (date: any) => {
  const d = toDate(date);
  if (!d) return false;
  const diff = Math.abs(Date.now() - d.getTime());
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days <= 3;
};

export function PortalCard({ item }: PortalCardProps) {
  const styles = getCategoryStyles(item.category);
  const publishDate = toDate(item.publishDate);
  const isItemNew = isNew(item.publishDate);

  return (
    <Card className={cn(
      "group h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/50 bg-white border-l-4",
      styles.border
    )}>
      <CardHeader className="p-5 pb-2">
        <div className="flex justify-between items-start mb-3">
          <Badge className={cn("uppercase text-[10px] font-bold tracking-wider rounded-md border", styles.color, styles.bg)} variant="outline">
            {item.category.replace('_', ' ').replace('-', ' ')}
          </Badge>
          {isItemNew && (
            <div className="flex items-center gap-1.5 bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded">
              <Sparkles className="w-3 h-3" />
              New
            </div>
          )}
        </div>
        <h3 className="font-headline font-bold text-base text-primary leading-tight line-clamp-2 group-hover:text-accent transition-colors">
          <Link href={item.link || '#'}>{item.title}</Link>
        </h3>
      </CardHeader>
      
      <CardContent className="p-5 pt-2 flex-grow">
        {item.organization && (
          <div className="flex items-center text-xs text-muted-foreground mb-2 font-medium">
            <Building2 className="w-3.5 h-3.5 mr-2 shrink-0 text-gray-400" />
            <span className="truncate">{item.organization}</span>
          </div>
        )}
        {item.location && (
          <div className="flex items-center text-xs text-muted-foreground mb-2 font-medium">
            <MapPin className="w-3.5 h-3.5 mr-2 shrink-0 text-gray-400" />
            <span className="truncate">{item.location}</span>
          </div>
        )}
        {!item.location && item.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 mt-2 leading-relaxed italic">
            {item.description}
          </p>
        )}
        <div className="mt-4 flex items-center text-[11px] text-gray-400 font-medium">
          <Calendar className="w-3.5 h-3.5 mr-1.5" />
          <span>{publishDate ? publishDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A'}</span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 mt-auto border-t border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium">
          <Clock className="w-3.5 h-3.5" />
          <span>{publishDate ? formatDistanceToNow(publishDate, { addSuffix: true }) : ''}</span>
        </div>
        <Button asChild variant="outline" size="sm" className="h-8 text-[11px] font-bold border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white transition-all rounded-md px-4">
          <Link href={item.link || '#'}>
            Details <ChevronRight className="w-3 h-3 ml-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
=======
export function PortalCard({ item }: PortalCardProps) {
  // Map PortalItem to the structure UpdateCard expects
  const normalizedItem = {
    ...item,
    id: item.id,
    title: item.title,
    organization: item.organization,
    publishDate: item.publishDate,
    link: item.link
  };

  // Map categories to matched colors in UpdateCard
  const categoryMap: Record<string, string> = {
    jobs: 'jobs',
    results: 'results',
    admit_cards: 'admit-cards',
    'answer-keys': 'answer-keys',
    syllabus: 'answer-keys', // Defaulting syllabus to a similar color
    other_exams: 'results',
  };

  return <UpdateCard item={normalizedItem} category={categoryMap[item.category] || item.category} />;
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
}
