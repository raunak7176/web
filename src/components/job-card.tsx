"use client"

import Link from "next/link"
import React from 'react'
import type { JobPosting } from "@/lib/types"
import './job-card.css'

const categoryColors: Record<string, string> = {
  SSC: '#3B82F6',      // Blue
  RAILWAY: '#10B981',  // Green
  BANKING: '#8B5CF6',  // Purple
  UPSC: '#F97316',     // Orange
  DEFENCE: '#DC2626',  // Red
  POLICE: '#DC2626',   // Red
};

const statusConfig: Record<string, { bg: string, color: string, dot: boolean }> = {
  'NEW POST': { bg: '#FEE2E2', color: '#DC2626', dot: true },
  'New': { bg: '#FEE2E2', color: '#DC2626', dot: true },
  'NEW': { bg: '#FEE2E2', color: '#DC2626', dot: true },
  'URGENT': { bg: '#FEF3C7', color: '#D97706', dot: false },
  'CLOSED': { bg: '#F3F4F6', color: '#6B7280', dot: false },
  'Closed': { bg: '#F3F4F6', color: '#6B7280', dot: false },
};

function getDaysRemaining(dateString: string): number {
  if (!dateString) return 999;
  try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = date.getTime() - now.getTime();
      return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  } catch {
      return 999;
  }
}

function formatDate(dateString: string) {
    if (!dateString) return '';
    try {
        return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
        return '';
    }
}

function getTimeAgo(dateInput: any) {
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
      return `${diffInHours} hr${diffInHours > 1 ? 's' : ''} ago`;
    }
    if (diffInDays < 30) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    const diffInMonths = Math.floor(diffInDays / 30);
    return `${diffInMonths} mo${diffInMonths > 1 ? 's' : ''} ago`;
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

  const timeAgo = getTimeAgo(job.createdAt || job.updatedAt);
  
  const categoryRaw = job.category || 'OTHER';
  let matchedColor = '#6B7280';
  for (const key in categoryColors) {
    if (categoryRaw.toUpperCase().includes(key)) {
      matchedColor = categoryColors[key];
      break;
    }
  }
  const color = matchedColor;

  // Status badge logic
  let status = null;
  if (job.isNew || (job as any).priority === 'High') {
    status = 'New';
  } else if (isUrgent) {
    status = 'URGENT';
  } else if (isClosed) {
    status = 'Closed';
  } else if (job.status && statusConfig[job.status]) {
    status = job.status;
  }
  
  const statusStyle = status ? (statusConfig[status] || statusConfig['NEW POST']) : null;

  // Vacancy Display Logic
  let vacDisplay = null;
  if (isValid(vacanciesRaw)) {
    const numMatch = String(vacanciesRaw).replace(/,/g, '').match(/\d+/);
    if (numMatch && parseInt(numMatch[0]) > 10000000) {
      vacDisplay = 'Check Notification';
    } else {
      vacDisplay = vacanciesRaw;
    }
  }

  // Info items
  const hasVac = vacDisplay !== null;
  const hasQual = isValid(qualificationRaw);
  const hasDate = isValid(applicationEndDate);

  const metaItems = [];
  if (hasVac) {
    metaItems.push(
      <span key="vac" className="meta-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        <span>{vacDisplay}</span>
      </span>
    );
  }
  if (hasQual) {
    metaItems.push(
      <span key="qual" className="meta-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c0 1.66 4 3 9 3s9-1.34 9-3v-5"></path>
        </svg>
        <span>{qualificationRaw}</span>
      </span>
    );
  }
  if (hasDate) {
    metaItems.push(
      <span key="date" className="meta-item">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>{formatDate(applicationEndDate)}</span>
      </span>
    );
  }

  return (
    <div className={`job-card ${isClosed ? 'closed' : ''} ${compact ? 'compact' : ''}`} style={{ '--accent-color': color } as React.CSSProperties}>
      {/* Clickable Area */}
      <Link href={`/jobs/${job.slug || job.id}`} className="absolute inset-0 z-0" aria-hidden="true" />
      
      {/* Left colored border */}
      <div className="card-border" style={{ backgroundColor: color }}></div>
      
      <div className="card-content">
        {/* Header: Category + Status */}
        <div className="card-header relative z-10">
          <span className="category-badge" style={{ color: color, backgroundColor: `${color}15` }}>
            {categoryRaw}
          </span>
          
          {status && statusStyle && (
            <span className="status-badge" style={{ 
              backgroundColor: statusStyle.bg, 
              color: statusStyle.color 
            }}>
              {statusStyle.dot && <span className="status-dot"></span>}
              {status}
            </span>
          )}
        </div>

        {/* Title & Org */}
        <div className="relative z-10">
          <h3 className="job-title">{job.title}</h3>
          {isValid(job.authority || job.organization) && (
            <p className="organization">{job.authority || job.organization}</p>
          )}
        </div>

        {/* Meta Info */}
        <div className="meta-row relative z-10">
          {metaItems.map((item, index) => (
            <React.Fragment key={index}>
              {item}
              {index < metaItems.length - 1 && <span className="meta-divider">|</span>}
            </React.Fragment>
          ))}
        </div>

        {/* Footer */}
        <div className="card-footer relative z-10">
          <span className="posted-time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {timeAgo ? `${timeAgo}` : 'Just now'}
          </span>
          
          {!isClosed ? (
            <Link href={`/jobs/${job.slug || job.id}`} className="details-btn relative z-20" style={{ borderColor: color, color: color }}>
              Details →
            </Link>
          ) : (
            <span className="closed-text relative z-20">Registration Ended</span>
          )}
        </div>
      </div>
    </div>
  );
}
