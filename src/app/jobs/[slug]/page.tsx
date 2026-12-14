'use client';

import Link from 'next/link';
import { Calendar, Users, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';
import { ShareButton } from "./ui/share-button";

const categoryColors: Record<string, string> = {
  // Post Types
  jobs: '#3B82F6',
  results: '#10B981',
  'admit-cards': '#8B5CF6',
  'answer-keys': '#F97316',
  'admit_cards': '#8B5CF6',
  'answer-keys-alt': '#F97316',
  
  // Exam Categories
  ssc: '#3B82F6', // Blue
  railway: '#22C55E', // Green
  banking: '#A855F7', // Purple
  upsc: '#F97316', // Orange
  police: '#EF4444', // Red
  defence: '#EF4444', // Red
};

const parseFlexibleDate = (dateInput?: any): Date | null => {
  if (!dateInput) return null;
  if (typeof dateInput === 'object' && dateInput.seconds) {
    return new Date(dateInput.seconds * 1000);
  }
  if (typeof dateInput === 'string') {
    const trimmed = dateInput.trim();
    // Handle DD-MM-YYYY or DD/MM/YYYY format (e.g. 28-12-2026)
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
  // 1. Check item.dates array (from Admin panel / Firestore)
  if (Array.isArray(item.dates)) {
    const found = item.dates.find((d: any) => {
      const label = (d.title || d.label || d.event || d.name || '').toLowerCase();
      return label.includes('last') || label.includes('end') || label.includes('close') || label.includes('closing');
    });
    if (found && (found.value || found.date)) return found.value || found.date;
  }

  // 2. Check item.importantDates array
  if (Array.isArray(item.importantDates)) {
    const found = item.importantDates.find((d: any) => {
      const label = (d.title || d.label || d.event || d.name || '').toLowerCase();
      return label.includes('last') || label.includes('end') || label.includes('close') || label.includes('closing');
    });
    if (found && (found.date || found.value)) return found.date || found.value;
  }

  // 3. Fallback to direct fields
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
  
  // Determine the primary category to display (e.g. SSC, Railway)
  const displayCategoryRaw = item.category || (item.categories && item.categories[0]) || category;
  const displayCategory = displayCategoryRaw.replace(/[-_]/g, ' ').toUpperCase();
  
  // Determine color based on the actual exam category (or default to post type color)
  const categoryKey = displayCategoryRaw.toLowerCase();
  const accentColor =
    categoryColors[categoryKey as keyof typeof categoryColors] ||
    categoryColors[category as keyof typeof categoryColors] ||
    '#6B7280';

  // Date logic
  const date = isJob
    ? getJobLastDate(item)
    : (item.postedDate || item.resultDate || item.releaseDate || item.publishDate || item.createdAt);
  
  const daysRemaining = isJob ? getDaysRemaining(date) : null;
  const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;
  
  const effectiveDate = item.createdAt || item.postedDate || item.releaseDate || item.publishDate;

  const qualification = isJob ? (item.eligibility?.qualification || item.minQualification || item.minQual) : null;
  const totalVacancy = isJob ? (item.vacancy?.total || item.totalVacancy || item.vacancyTotal || item.totalPosts) : null;

  return (
    <Link href={link} className="block group h-full">
      <div
        className={cn(
          "relative bg-white p-3.5 rounded-[10px] border border-slate-100 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] transition-all duration-300 h-full flex flex-col",
          "hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.1)] hover:border-slate-200 hover:-translate-y-0.5",
          "border-l-[4px]",
          compact ? "w-full mx-auto" : "w-full"
        )}
        style={{ borderLeftColor: accentColor }}
      >
        {/* Header Row: Category Badge (Left) & Status Badge (Right) */}
        <div className="flex justify-between items-center mb-2">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-black tracking-wide uppercase"
            style={{ backgroundColor: `${accentColor}12`, color: accentColor }}
          >
            {displayCategory}
          </span>
          
          <div className="flex items-center gap-2">
            {isNew(effectiveDate) && (
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#DC2626] tracking-wide uppercase">
                <span className="size-1.5 rounded-full bg-[#DC2626] animate-pulse"></span>
                New Post
              </span>
            )}
            {isJob && isUrgent && !isNew(effectiveDate) && (
              <span className="px-2 py-0.5 rounded bg-[#FFF7ED] text-[10px] font-bold text-[#EA580C] tracking-wide uppercase">
                Urgent
              </span>
            )}
          </div>
        </div>

        {/* Title Section */}
        <div className="mb-2.5">
          <h4
            className={cn(
              "font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-2",
              compact ? "text-[14px]" : "text-[15px]"
            )}
          >
            {item.title}
          </h4>
          {(item.authority || item.organization) && (
            <p className="text-[12px] text-slate-400 mt-0.5 truncate font-medium">
              {item.authority || item.organization}
            </p>
          )}
        </div>

        {/* Info Row (Single Line, No Pipes) */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 font-semibold">
            {isJob && hasVac(totalVacancy) && (
              <span className="flex items-center gap-1.5">
                <Users className="size-3.5 text-slate-400" />
                {totalVacancy} Vacancy
              </span>
            )}
            {isJob && hasQual(qualification) && (
              <span className="flex items-center gap-1.5">
                <GraduationCap className="size-3.5 text-slate-400" />
                <span className="truncate max-w-[100px]">{qualification}</span>
              </span>
            )}
            {!isJob && (
              <span className="flex items-center gap-1.5">
                <Briefcase className="size-3.5 text-slate-400" />
                <span className="truncate max-w-[150px]">{item.examName || item.authority || item.organization || 'Update'}</span>
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5 text-slate-400" />
              {formatDate(date)}
            </span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {getTimeAgoCompact(effectiveDate)}
          </div>
          <div className="flex items-center gap-2">
            <div onClick={(e) => e.preventDefault()}>
              <ShareButton
                title={item.title}
                url={link}
                variant="ghost"
                size="icon"
                showText={false}
                className="h-7 w-7 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full"
              />
            </div>
            <div className="flex items-center gap-1 text-[#D97706] font-bold text-[12px] transition-colors group-hover:text-[#B45309]">
              Details <ArrowRight className="size-3.5" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
