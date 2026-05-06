'use client';

import Link from 'next/link';
import { Calendar, Users, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

const categoryColors: Record<string, string> = {
  jobs: '#3B82F6',
  results: '#10B981',
  'admit-cards': '#8B5CF6',
  'answer-keys': '#F97316',
  'admit_cards': '#8B5CF6',
  'answer-keys-alt': '#F97316',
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
    const accentColor = categoryColors[category as keyof typeof categoryColors] || '#6B7280';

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
                "relative bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm transition-all duration-300 h-full flex flex-col",
                "hover:shadow-md hover:border-primary/20 hover:-translate-y-0.5",
                "border-l-[3px]",
                compact && "max-w-[300px] mx-auto"
            )} style={{ borderLeftColor: accentColor }}>
                {/* Header */}
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-1.5">
                        {isNew(effectiveDate) && (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase tracking-tight">
                                <span className="size-1.5 rounded-full bg-red-600 animate-pulse"></span>
                                New
                            </span>
                        )}
                        {isJob && isUrgent && (
                            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-tight">
                                Urgent
                            </span>
                        )}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Calendar className="size-3" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>

                {/* Title */}
                <div className="flex-1 min-w-0">
                    <h4 className={cn(
                        "font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight line-clamp-2",
                        compact ? "text-[13px]" : "text-[14px]"
                    )}>
                        {item.title}
                    </h4>
                    {(item.authority || item.organization) && (
                        <p className="text-[11px] text-slate-500 mt-1 truncate">
                            · {item.authority || item.organization}
                        </p>
                    )}
                </div>

                {/* Info Section */}
                {isJob && (hasQual(qualification) || hasVac(totalVacancy)) && (
                    <div className="flex items-center gap-2 mt-2.5 text-[11px] text-slate-500 overflow-hidden whitespace-nowrap">
                        {hasVac(totalVacancy) && (
                            <span className="inline-flex items-center gap-1 shrink-0">
                                <Users className="size-3" />
                                <span className="truncate max-w-[70px]">{totalVacancy}</span>
                            </span>
                        )}
                        {hasVac(totalVacancy) && hasQual(qualification) && <span className="text-slate-300">|</span>}
                        {hasQual(qualification) && (
                            <span className="inline-flex items-center gap-1 shrink-0">
                                <GraduationCap className="size-3" />
                                <span className="truncate max-w-[100px]">{qualification}</span>
                            </span>
                        )}
                    </div>
                )}

                {!isJob && (
                    <div className="flex items-center gap-2 mt-2.5 text-[11px] text-slate-500 truncate">
                        <Briefcase className="size-3 shrink-0" />
                        <span className="truncate">{item.examName || item.authority || item.organization || 'Exam Update'}</span>
                    </div>
                )}

                {/* Action Footer */}
                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-50">
                    <span className="text-[10px] text-slate-400 font-medium">
                        {getTimeAgoCompact(effectiveDate)}
                    </span>
                    <div className="flex items-center gap-1 text-primary font-bold text-[11px] uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
                        Details <ArrowRight className="size-3" />
                    </div>
                </div>
            </div>
        </Link>
    );
};
