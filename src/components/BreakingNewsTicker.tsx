
'use client';

import { useEffect, useState } from 'react';
import { getBreakingNews } from '@/lib/db';
import { BreakingNews } from '@/lib/types';
import { Bell } from 'lucide-react';

export function BreakingNewsTicker() {
  const [news, setNews] = useState<BreakingNews[]>([]);

  useEffect(() => {
    getBreakingNews().then(setNews);
  }, []);

  if (news.length === 0) return null;

  return (
    <div 
      className="bg-red-600 text-white h-10 flex items-center overflow-hidden z-50 sticky top-0"
      role="marquee"
      aria-live="polite"
    >
      <div className="bg-red-700 px-4 h-full flex items-center font-bold text-xs uppercase tracking-wider whitespace-nowrap z-10 shadow-lg border-r border-white/10">
        <Bell className="w-4 h-4 mr-2" />
        Breaking News
      </div>
      <div className="flex-1 relative overflow-hidden flex items-center h-full">
        <div className="flex whitespace-nowrap animate-ticker hover:[animation-play-state:paused] duration-[30s]">
          {news.map((item) => (
            <span key={item.id} className="mx-8 text-sm font-bold flex items-center">
              🔥 {item.text}
            </span>
          ))}
          {/* Duplicate for seamless looping */}
          {news.map((item) => (
            <span key={`dup-${item.id}`} className="mx-8 text-sm font-bold flex items-center">
              🔥 {item.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
