
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Users, ChevronRight, Bookmark, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { JobPosting } from '@/lib/types';

interface JobCardProps {
  job: JobPosting & { isNew?: boolean };
}

function Countdown({ toDate }: { toDate: string }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const deadline = new Date(toDate).getTime();
      const distance = deadline - now;

      if (distance < 0) {
        setTimeLeft('Expired');
        setIsUrgent(false);
        clearInterval(interval);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      if (days < 3) {
        setIsUrgent(true);
      }

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h left`);
      } else {
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours}h ${minutes}m left`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [toDate]);

  return (
    <span className={isUrgent ? 'text-urgent font-bold' : 'text-gray-600'}>
      {timeLeft}
    </span>
  );
}

export function JobCard({ job }: JobCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl p-6 border-l-4 border-primary shadow-sm hover:shadow-lg transition-all flex flex-col h-full relative"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 flex-wrap">
          {job.isNew && <Badge className="bg-green-100 text-green-800 border-green-200">New</Badge>}
          {job.vacancies && <Badge className="bg-blue-100 text-primary border-blue-200">{job.vacancies} Posts</Badge>}
        </div>
        <button className="text-gray-400 hover:text-primary transition-colors" aria-label="Bookmark Job">
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      <h3 className="font-headline font-bold text-gray-900 text-lg mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
        <Link href={`/jobs/${job.id}`}>{job.title}</Link>
      </h3>
      
      <p className="text-sm text-gray-500 font-medium mb-4">{job.organization}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {job.qualification && <Badge variant="secondary">{job.qualification}</Badge>}
      </div>

      <div className="space-y-3 mb-6 mt-auto">
        <div className="flex items-center text-sm font-semibold">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <Countdown toDate={job.applicationEndDate} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-100 font-bold rounded-xl h-10" asChild>
          <Link href={`/jobs/${job.id}`}>Details</Link>
        </Button>
        <Button asChild className="bg-accent hover:bg-orange-700 text-white font-bold rounded-xl h-10 shadow-md transition-all">
          <a href={job.detailsUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
        </Button>
      </div>
    </motion.div>
  );
}
