
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Users, ChevronRight, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface JobCardProps {
  job: {
    id: string;
    title: string;
    organization: string;
    vacancies?: string;
    lastDate: string;
    isNew?: boolean;
    isUrgent?: boolean;
    qualification?: string;
  };
}

export function JobCard({ job }: JobCardProps) {
  const isUrgentSoon = new Date(job.lastDate).getTime() - Date.now() < 3 * 24 * 60 * 60 * 1000;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-gray-50 rounded-2xl p-6 border-l-4 border-blue-500 shadow-sm hover:shadow-lg transition-all flex flex-col h-full relative"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2">
          {job.isNew && <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-2 py-0 text-[10px] font-bold uppercase tracking-wider">New</Badge>}
          {job.isUrgent && <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-none px-2 py-0 text-[10px] font-bold uppercase tracking-wider">Urgent</Badge>}
        </div>
        <button className="text-gray-400 hover:text-blue-600 transition-colors">
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      <h3 className="font-headline font-bold text-gray-900 text-lg mb-2 line-clamp-2 min-h-[3.5rem] group-hover:text-blue-600 transition-colors">
        {job.title}
      </h3>
      
      <p className="text-sm text-gray-500 font-medium mb-6">{job.organization}</p>

      <div className="space-y-3 mb-8">
        <div className="flex items-center text-sm font-semibold">
          <Users className="w-4 h-4 mr-2 text-green-600" />
          <span className="text-green-700">{job.vacancies || 'Multiple'} Vacancies</span>
        </div>
        <div className="flex items-center text-sm font-semibold">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span className={isUrgentSoon ? 'text-red-600' : 'text-gray-600'}>
            Last Date: {job.lastDate}
          </span>
        </div>
        <div className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
          Qualification: {job.qualification || 'As per norms'}
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3">
        <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 font-bold rounded-xl h-10 px-0" asChild>
          <Link href={`/jobs/${job.id}`}>Details</Link>
        </Button>
        <Button className="bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl h-10 px-0 shadow-md transition-all">
          Apply Now
        </Button>
      </div>
    </motion.div>
  );
}
