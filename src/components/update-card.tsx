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
                "relative bg-white p-4 rounded-xl border border-slate-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] transition-all duration-500 h-full flex flex-col",
                "hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] hover:border-primary/20 hover:-translate-y-1",
                "before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-transparent before:to-slate-50/50 before:opacity-0 group-hover:before:opacity-100 before:transition-opacity",
                "border-l-[4px]",
                compact ? "w-full sm:max-w-[320px] mx-auto" : "w-full"
            )} style={{ borderLeftColor: accentColor }}>
                {/* Header */}
                <div className="flex justify-between items-center mb-3 relative z-10">
                    <div className="flex items-center gap-2">
                        {isNew(effectiveDate) && (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-50 text-[10px] font-bold text-red-600 border border-red-100/50 uppercase tracking-tight">
                                <span className="size-1.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.5)]"></span>
                                New
                            </span>
                        )}
                        {isJob && isUrgent && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-[10px] font-bold text-amber-600 border border-amber-100/50 uppercase tracking-tight">
                                Urgent
                            </span>
                        )}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 bg-slate-50/80 px-2 py-0.5 rounded-md border border-slate-100/50">
                        <Calendar className="size-3 text-slate-400" />
                        <span>{formatDate(date)}</span>
                    </div>
                </div>

                {/* Title Section */}
                <div className="flex-1 min-w-0 relative z-10">
                    <h4 className={cn(
                        "font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-2",
                        compact ? "text-[14px]" : "text-[15px]"
                    )}>
                        {item.title}
                    </h4>
                    {(item.authority || item.organization) && (
                        <p className="text-[11px] font-semibold text-slate-500 mt-1.5 flex items-center gap-1">
                            <span className="size-1 rounded-full bg-slate-300"></span>
                            <span className="truncate">{item.authority || item.organization}</span>
                        </p>
                    )}
                </div>

                {/* Info Section - Premium Icons */}
                {isJob && (hasQual(qualification) || hasVac(totalVacancy)) && (
                    <div className="flex items-center gap-3 mt-4 relative z-10 overflow-hidden">
                        {hasVac(totalVacancy) && (
                            <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100/50">
                                <Users className="size-3 text-slate-400" />
                                <span className="text-[11px] font-bold text-slate-600">{totalVacancy}</span>
                            </div>
                        )}
                        {hasQual(qualification) && (
                            <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100/50">
                                <GraduationCap className="size-3 text-slate-400" />
                                <span className="text-[11px] font-bold text-slate-600 truncate max-w-[100px]">{qualification}</span>
                            </div>
                        )}
                    </div>
                )}

                {!isJob && (
                    <div className="flex items-center gap-2 mt-4 relative z-10 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100/50">
                        <Briefcase className="size-3 text-slate-400 shrink-0" />
                        <span className="text-[11px] font-bold text-slate-600 truncate">{item.examName || item.authority || item.organization || 'Exam Update'}</span>
                    </div>
                )}

                {/* Action Footer */}
                <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-100 relative z-10">
                    <span className="text-[10px] text-slate-400 font-bold tracking-tight uppercase">
                        {getTimeAgoCompact(effectiveDate)}
                    </span>
                    <div className="flex items-center gap-1.5 text-primary font-black text-[11px] uppercase tracking-wider group-hover:gap-2.5 transition-all bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10">
                        Details <ArrowRight className="size-3.5" />
                    </div>
                </div>
            </div>
        </Link>
    );
};
