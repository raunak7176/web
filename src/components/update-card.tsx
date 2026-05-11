'use client';

import Link from 'next/link';
import { Calendar, Users, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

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

const isNew = (dateString?: string): boolean => {
  if (!dateString) return false;
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  } catch (e) {
    return false;
  }
};

const getDaysRemaining = (dateString?: string): number => {
    if (!dateString) return 999;
    try {
        const date = new Date(dateString);
        const now = new Date();
        const diff = date.getTime() - now.getTime();
        return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    } catch {
        return 999;
    }
};

const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return 'N/A';
    }
};

const getTimeAgoCompact = (dateInput: any) => {
    if (!dateInput) return '';
    try {
        const d = typeof dateInput === 'string' ? new Date(dateInput) : new Date(dateInput.seconds * 1000);
        const now = new Date();
        const diffInMs = now.getTime() - d.getTime();
        if (diffInMs < 0) return 'Just now';
        const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
        if (diffInHours === 0) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    } catch (e) {
        return '';
    }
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
    const accentColor = categoryColors[categoryKey as keyof typeof categoryColors] 
                     || categoryColors[category as keyof typeof categoryColors] 
                     || '#6B7280';

    // Date logic
    const date = isJob 
        ? (item.importantDates?.find((d:any) => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || item.lastDate) 
        : (item.postedDate || item.resultDate || item.releaseDate || item.publishDate);
    
    const daysRemaining = isJob ? getDaysRemaining(date) : null;
    const isUrgent = daysRemaining !== null && daysRemaining <= 7 && daysRemaining > 0;
    
    const effectiveDate = item.createdAt || item.postedDate || item.releaseDate || item.publishDate; 

    const qualification = isJob ? (item.eligibility?.qualification || item.minQualification || item.minQual) : null;
    const totalVacancy = isJob ? (item.vacancy?.total || item.totalVacancy || item.vacancyTotal || item.totalPosts) : null;

    return (
        <Link href={link} className="block group h-full">
            <div className={cn(
                "relative bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all duration-300 h-full flex flex-col",
                "hover:shadow-md hover:border-primary/20 hover:-translate-y-1",
                "border-l-[4px]",
                compact ? "w-full sm:max-w-[320px] mx-auto" : "w-full"
            )} style={{ borderLeftColor: accentColor }}>
                
                {/* Header Row: Category Badge (Left) & Status Badge (Right) */}
                <div className="flex justify-between items-center mb-3">
                    <span 
                        className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase"
                        style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                    >
                        {displayCategory}
                    </span>
                    
                    <div className="flex items-center gap-2">
                        {isNew(effectiveDate) && (
                            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-50 text-[10px] font-bold text-red-600 tracking-wider uppercase">
                                <span className="size-1.5 rounded-full bg-red-600 animate-pulse"></span>
                                New
                            </span>
                        )}
                        {isJob && isUrgent && !isNew(effectiveDate) && (
                            <span className="px-2 py-1 rounded-md bg-red-600 text-[10px] font-bold text-white tracking-wider uppercase shadow-sm">
                                Urgent
                            </span>
                        )}
                    </div>
                </div>

                {/* Title Section */}
                <div className="mb-4">
                    <h4 className={cn(
                        "font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-2",
                        compact ? "text-[14px]" : "text-[15px]"
                    )}>
                        {item.title}
                    </h4>
                    {(item.authority || item.organization) && (
                        <p className="text-[12px] text-slate-500 mt-1 truncate">
                            {item.authority || item.organization}
                        </p>
                    )}
                </div>

                {/* Info Row (Single Line) */}
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 font-medium">
                        {isJob && hasVac(totalVacancy) && (
                            <>
                                <span className="flex items-center gap-1.5">
                                    <Users className="size-3.5 text-slate-400" />
                                    {totalVacancy}
                                </span>
                                <span className="text-slate-300">|</span>
                            </>
                        )}
                        {isJob && hasQual(qualification) && (
                            <>
                                <span className="flex items-center gap-1.5">
                                    <GraduationCap className="size-3.5 text-slate-400" />
                                    <span className="truncate max-w-[100px]">{qualification}</span>
                                </span>
                                <span className="text-slate-300">|</span>
                            </>
                        )}
                        {!isJob && (
                            <>
                                <span className="flex items-center gap-1.5">
                                    <Briefcase className="size-3.5 text-slate-400" />
                                    <span className="truncate max-w-[150px]">{item.examName || item.authority || item.organization || 'Update'}</span>
                                </span>
                                <span className="text-slate-300">|</span>
                            </>
                        )}
                        <span className="flex items-center gap-1.5">
                            <Calendar className="size-3.5 text-slate-400" />
                            {formatDate(date)}
                        </span>
                    </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                        <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {getTimeAgoCompact(effectiveDate)}
                    </div>
                    <div className="flex items-center gap-1.5 text-orange-600 font-semibold text-[11px] px-3 py-1.5 rounded-md border border-orange-600 group-hover:bg-orange-50 transition-colors">
                        Details <ArrowRight className="size-3" />
                    </div>
                </div>
            </div>
        </Link>
    );
};
