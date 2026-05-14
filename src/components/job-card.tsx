"use client"

import Link from "next/link"
import React from 'react'
import type { JobPosting } from "@/lib/types"
import { Calendar, Users, GraduationCap, ArrowRight, Clock, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ShareButton } from "./ui/share-button"

const categoryColors: Record<string, string> = {
  SSC: '#3B82F6',      // Blue
  RAILWAY: '#10B981',  // Green
  BANKING: '#8B5CF6',  // Purple
  UPSC: '#F97316',     // Orange
  DEFENCE: '#DC2626',  // Red
  POLICE: '#DC2626',   // Red
};

function getDaysRemaining(dateString: string): number {
    if (!dateString) return 999;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 999;
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function formatDate(dateString: string) {
    if (!dateString) return '';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return '';
    }
}

function getTimeAgoCompact(dateInput: any) {
  if (!dateInput) return '';
  try {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : new Date(dateInput.seconds * 1000);
    const now = new Date();
    const diffInMs = now.getTime() - d.getTime();
    if (diffInMs < 0) return 'Just now';
    
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    if (diffInDays === 0) {
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      if (diffInHours === 0) return 'Just now';
      return `${diffInHours}h ago`;
    }
    if (diffInDays < 30) return `${diffInDays}d ago`;
    const diffInMonths = Math.floor(diffInDays / 30);
    return `${diffInMonths}mo ago`;
  } catch (e) {
    return '';
  }
}

function isValid(val: any) {
  if (!val || val === 'N/A' || String(val).trim() === '' || String(val).trim().toLowerCase() === 'not specified') return false;
  return true;
}

interface JobCardProps {
  job: JobPosting;
  compact?: boolean;
}

export function JobCard({ job, compact = false }: JobCardProps) {
  const applicationEndDate = job.importantDates?.find(d => d.title.toLowerCase().includes('end') || d.title.toLowerCase().includes('last'))?.date || job.lastDate || '';
  const daysRemaining = getDaysRemaining(applicationEndDate);
  const isUrgent = daysRemaining > 0 && daysRemaining <= 7;
  const isClosed = daysRemaining === 0 && isValid(applicationEndDate);
  
  const qualificationRaw = job.eligibility?.qualification || (job as any).minQualification;
  const vacanciesRaw = job.vacancy?.total || (job as any).totalVacancies || (job as any).totalVacancy;

  const timeAgo = getTimeAgoCompact(job.createdAt || job.updatedAt);
  
  const categoryRaw = job.category || 'OTHER';
  let matchedColor = '#6B7280';
  for (const key in categoryColors) {
    if (categoryRaw.toUpperCase().includes(key)) {
      matchedColor = categoryColors[key];
      break;
    }
  }
  const color = matchedColor;

  // Vacancy Display Logic
  let vacDisplay = null;
  if (isValid(vacanciesRaw)) {
    const numMatch = String(vacanciesRaw).replace(/,/g, '').match(/\d+/);
    if (numMatch && parseInt(numMatch[0]) > 10000000) {
      vacDisplay = 'Check Details';
    } else {
      vacDisplay = vacanciesRaw;
    }
  }

  const hasVac = vacDisplay !== null;
  const hasQual = isValid(qualificationRaw);
  const hasDate = isValid(applicationEndDate);

  return (
    <Link href={`/jobs/${job.slug || job.id}`} className="block group h-full">
      <div 
        className={cn(
          "relative bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] transition-all duration-500 h-full flex flex-col overflow-hidden",
          "hover:shadow-[0_15px_35px_-5px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 hover:border-slate-200",
          "before:absolute before:inset-0 before:bg-gradient-to-br before:from-transparent before:to-slate-50/80 before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-500",
          "border-l-[4px]",
          isClosed ? "opacity-75 grayscale-[0.2]" : "",
          compact ? "w-full sm:max-w-[320px] mx-auto" : "w-full"
        )} 
        style={{ borderLeftColor: color }}
      >
        {/* Decorative background blur */}
        <div 
          className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: color }}
        />

        {/* Header */}
        <div className="flex justify-between items-start mb-4 relative z-10">
          <div className="flex flex-col gap-2">
            <span 
              className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg w-fit"
              style={{ color: color, backgroundColor: `${color}15` }}
            >
              {categoryRaw}
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {job.isNew && !isClosed && (
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-50 text-[10px] font-bold text-red-600 border border-red-100/50 uppercase tracking-tight">
                  <span className="size-1.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.5)]"></span>
                  New Post
                </span>
              )}
              {isUrgent && !isClosed && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-[10px] font-bold text-amber-600 border border-amber-100/50 uppercase tracking-tight">
                  <Clock className="size-2.5" /> Urgent
                </span>
              )}
              {isClosed && (
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 border border-slate-200 uppercase tracking-tight">
                  Closed
                </span>
              )}
            </div>
          </div>
          
          {hasDate && (
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5 bg-slate-50/80 px-2.5 py-1.5 rounded-md border border-slate-100 shadow-sm">
              <Calendar className="size-3.5 text-slate-400" />
              <span>{formatDate(applicationEndDate)}</span>
            </div>
          )}
        </div>

        {/* Title Section */}
        <div className="flex-1 min-w-0 relative z-10">
          <h3 className={cn(
            "font-extrabold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-2",
            compact ? "text-[15px]" : "text-[16px] sm:text-[17px]"
          )}>
            {job.title}
          </h3>
          {isValid(job.authority || job.organization) && (
            <p className="text-[12px] font-semibold text-slate-500 mt-2 flex items-center gap-1.5">
              <span className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: color }}></span>
              <span className="truncate">{job.authority || job.organization}</span>
            </p>
          )}
        </div>

        {/* Info Section - Premium Icons */}
        <div className="flex flex-wrap items-center gap-2 mt-5 relative z-10">
          {hasVac && (
            <div className="flex items-center gap-1.5 shrink-0 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-100/80 shadow-sm">
              <Users className="size-3.5 text-slate-400" />
              <span className="text-[11px] font-bold text-slate-700">{vacDisplay} Posts</span>
            </div>
          )}
          {hasQual && (
            <div className="flex items-center gap-1.5 shrink-0 bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-100/80 shadow-sm max-w-full">
              <GraduationCap className="size-3.5 text-slate-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-700 truncate">{qualificationRaw}</span>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100/80 relative z-10">
          <span className="text-[10px] text-slate-400 font-bold tracking-tight uppercase flex items-center gap-1">
            <Clock className="size-3" />
            {timeAgo}
          </span>
          {!isClosed ? (
            <div className="flex items-center gap-2">
              <div onClick={(e) => e.preventDefault()}>
                <ShareButton 
                  title={job.title} 
                  url={`/jobs/${job.slug || job.id}`} 
                  variant="ghost" 
                  size="icon"
                  showText={false}
                  className="h-8 w-8 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full"
                />
              </div>
              <div 
                className="flex items-center gap-1.5 font-black text-[11px] uppercase tracking-wider group-hover:gap-2.5 transition-all px-4 py-1.5 rounded-full border shadow-sm group-hover:shadow-md"
                style={{ color: color, backgroundColor: `${color}05`, borderColor: `${color}20` }}
              >
                Details <ArrowRight className="size-3.5" />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div onClick={(e) => e.preventDefault()}>
                <ShareButton 
                  title={job.title} 
                  url={`/jobs/${job.slug || job.id}`} 
                  variant="ghost" 
                  size="icon"
                  showText={false}
                  className="h-8 w-8 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full"
                />
              </div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100 shadow-sm">
                Registration Ended
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
