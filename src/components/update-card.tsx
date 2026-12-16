'use client';

import Link from 'next/link';
import { Calendar, Users, GraduationCap, Briefcase, ArrowRight, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';
import { ShareButton } from './ui/share-button';

const categoryColors: Record<string, string> = {
  // Post Types
  jobs: '#3B82F6',
  results: '#10B981',
  'admit-cards': '#8B5CF6',
  'answer-keys': '#F97316',
  admit_cards: '#8B5CF6',
  'answer-keys-alt': '#F97316',

  // Exam Categories
  ssc: '#3B82F6',
  railway: '#22C55E',
  banking: '#A855F7',
  upsc: '#F97316',
  police: '#EF4444',
  defence: '#EF4444',
};

const parseFlexibleDate = (dateInput?: any): Date | null => {
  if (!dateInput) return null;
  if (typeof dateInput === 'object' && dateInput.seconds) {
    return new Date(dateInput.seconds * 1000);
  }
  if (typeof dateInput === 'string') {
    const trimmed = dateInput.trim();
    const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const day = parseInt(dmyMatch[1], 10);
      const month = parseInt(dmyMatch[2], 10) - 1;
      const year = parseInt(dmyMatch[3], 10);
      const d = new Date(year, month, day);
      if (!isNaN(d.getTime())) return d;
    }
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) return parsed;
  }
  return null;
};

const isNew = (dateInput?: any): boolean => {
  const date = parseFlexibleDate(dateInput);
  if (!date) return false;
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= 3;
};

const getDaysRemaining = (dateInput?: any): number => {
  const date = parseFlexibleDate(dateInput);
  if (!date) return 999;
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

const formatDate = (dateInput?: any) => {
  if (!dateInput) return 'N/A';
  const d = parseFlexibleDate(dateInput);
  if (!d) {
    return typeof dateInput === 'string' && dateInput.trim() ? dateInput.trim() : 'N/A';
  }
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const getTimeAgoCompact = (dateInput: any) => {
  const d = parseFlexibleDate(dateInput);
  if (!d) return '';
  const now = new Date();
  const diffInMs = now.getTime() - d.getTime();
  if (diffInMs < 0) return 'Just now';
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  if (diffInHours === 0) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};

const getJobLastDate = (item: any) => {
  if (Array.isArray(item.dates)) {
    const found = item.dates.find((d: any) => {
      const label = (d.title || d.label || d.event || d.name || '').toLowerCase();
      return label.includes('last') || label.includes('end') || label.includes('close') || label.includes('closing');
    });
    if (found && (found.value || found.date)) return found.value || found.date;
  }

  if (Array.isArray(item.importantDates)) {
    const found = item.importantDates.find((d: any) => {
      const label = (d.title || d.label || d.event || d.name || '').toLowerCase();
      return label.includes('last') || label.includes('end') || label.includes('close') || label.includes('closing');
    });
    if (found && (found.date || found.value)) return found.date || found.value;
  }

  return (
    item.last_date ||
    item.lastDate ||
    item.endDate ||
    item.applicationEndDate ||
    item.lastDateToApply ||
    item.closingDate ||
    null
  );
};

const hasQual = (val: any) => val && val !== 'N/A' && val !== 'Check Details';
const hasVac = (val: any) => val && val !== 'N/A';

export interface UpdateCardProps {
  item: any;
  category: string;
  compact?: boolean;
}

export const UpdateCard = ({ item, category, compact = false }: UpdateCardProps) => {
  const isJob = category === 'jobs';
  const link = item.link || `/${category}/${item.slug || item.id}`;

  const displayCategoryRaw = item.category || (item.categories && item.categories[0]) || category;
  const displayCategory = displayCategoryRaw.replace(/[-_]/g, ' ').toUpperCase();

  const categoryKey = displayCategoryRaw.toLowerCase();
  const accentColor =
    categoryColors[categoryKey as keyof typeof categoryColors] ||
    categoryColors[category as keyof typeof categoryColors] ||
    '#6B7280';

  const date = isJob
    ? getJobLastDate(item)
    : item.postedDate || item.resultDate || item.releaseDate || item.publishDate || item.createdAt;

  const daysRemaining = isJob ? getDaysRemaining(date) : null;
  const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;

  const effectiveDate = item.createdAt || item.postedDate || item.releaseDate || item.publishDate;

  const qualification = isJob ? item.eligibility?.qualification || item.minQualification || item.minQual : null;
  const totalVacancy = isJob ? item.vacancy?.total || item.totalVacancy || item.vacancyTotal || item.totalPosts : null;

  return (
    <Link href={link} className="block group h-full">
      <div
        className={cn(
          'relative bg-white p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all duration-200 h-full flex flex-col',
          'hover:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.09)] hover:border-slate-300/80 sm:hover:-translate-y-0.5',
          'border-l-[3.5px] sm:border-l-[4px]',
          compact ? 'w-full mx-auto' : 'w-full'
        )}
        style={{ borderLeftColor: accentColor }}
      >
        {/* Header Row */}
        <div className="flex justify-between items-center gap-2 mb-1.5">
          <span
            className="px-2 py-0.5 rounded text-[9.5px] sm:text-[10px] font-extrabold tracking-wide uppercase"
            style={{ backgroundColor: `${accentColor}14`, color: accentColor }}
          >
            {displayCategory}
          </span>

          <div className="flex items-center gap-1.5">
            {isNew(effectiveDate) && (
              <span className="flex items-center gap-1 text-[9.5px] sm:text-[10px] font-bold text-[#DC2626] tracking-wide uppercase">
                <span className="size-1.5 rounded-full bg-[#DC2626] animate-pulse" />
                New
              </span>
            )}
            {isJob && isUrgent && !isNew(effectiveDate) && (
              <span className="px-1.5 py-0.5 rounded bg-[#FFF7ED] text-[9.5px] sm:text-[10px] font-bold text-[#EA580C] tracking-wide uppercase">
                Closing Soon
              </span>
            )}
          </div>
        </div>

        {/* Title & Org */}
        <div className="mb-2">
          <h4
            className={cn(
              'font-bold sm:font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-2',
              compact ? 'text-[13px] sm:text-[14px]' : 'text-[13.5px] sm:text-[14.5px]'
            )}
          >
            {item.title}
          </h4>
          {(item.authority || item.organization) && (
            <p className="text-[11px] sm:text-[12px] text-slate-500 mt-0.5 truncate font-medium">
              {item.authority || item.organization}
            </p>
          )}
        </div>

        {/* Key Metadata Row */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 font-semibold">
            {isJob && hasVac(totalVacancy) && (
              <span className="inline-flex items-center gap-1">
                <Users className="size-3 text-slate-400 shrink-0" />
                <span>{totalVacancy} Posts</span>
              </span>
            )}
            {isJob && hasQual(qualification) && (
              <span className="hidden sm:inline-flex items-center gap-1">
                <GraduationCap className="size-3 text-slate-400 shrink-0" />
                <span className="truncate max-w-[115px]">{qualification}</span>
              </span>
            )}
            {!isJob && (
              <span className="inline-flex items-center gap-1">
                <Briefcase className="size-3 text-slate-400 shrink-0" />
                <span className="truncate max-w-[140px]">
                  {item.examName || item.authority || item.organization || 'Update'}
                </span>
              </span>
            )}
            <span className={cn('inline-flex items-center gap-1', isUrgent && 'text-red-600')}>
              <Calendar className={cn('size-3 shrink-0', isUrgent ? 'text-red-500' : 'text-slate-400')} />
              <span>{formatDate(date)}</span>
            </span>
          </div>
        </div>

        {/* Slim Action Footer */}
        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1 text-[10.5px] sm:text-[11px] text-slate-400 font-medium">
            <Clock className="size-3 shrink-0" />
            <span>{getTimeAgoCompact(effectiveDate)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div onClick={(e) => e.preventDefault()}>
              <ShareButton
                title={item.title}
                url={link}
                variant="ghost"
                size="icon"
                showText={false}
                className="h-6 w-6 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full"
              />
            </div>
            <div className="flex items-center gap-0.5 text-[#D97706] font-bold text-[11.5px] sm:text-[12px] transition-colors group-hover:text-[#B45309]">
              <span>Details</span>
              <ArrowRight className="size-3.5" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
