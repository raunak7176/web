
'use client';

import { useEffect, useState } from 'react';
import { getBreakingNews } from '@/lib/db';
import { BreakingNews } from '@/lib/types';
import { Megaphone } from 'lucide-react';

export function BreakingNewsTicker() {
  const [news, setNews] = useState<BreakingNews[]>([]);

  useEffect(() => {
    getBreakingNews().then(setNews);
  }, []);

  if (news.length === 0) return null;

  return (
    <div className="bg-primary text-primary-foreground h-10 flex items-center overflow-hidden border-b border-white/10 z-50">
      <div className="bg-accent text-accent-foreground px-4 h-full flex items-center font-bold text-xs uppercase tracking-wider whitespace-nowrap z-10 shadow-lg">
        <Megaphone className="w-4 h-4 mr-2" />
        Breaking News
      </div>
      <div className="flex-1 relative overflow-hidden flex items-center h-full">
        <div className="flex whitespace-nowrap animate-ticker hover:pause">
          {news.map((item) => (
            <span key={item.id} className="mx-8 text-sm font-medium hover:text-accent transition-colors cursor-pointer">
              {item.text}
            </span>
          ))}
          {/* Duplicate for seamless looping */}
          {news.map((item) => (
            <span key={`dup-${item.id}`} className="mx-8 text-sm font-medium hover:text-accent transition-colors cursor-pointer">
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
