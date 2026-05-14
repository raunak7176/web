'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { List, Share2 } from 'lucide-react';
import Link from 'next/link';
import { BreakingNews } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { ShareButton } from '../ui/share-button';

const getNewsItemLink = (item: any): string => {
  if (item.url) {
    return item.url;
  }
  if (item.relatedEntityType && item.relatedEntityId) {
    return `/${item.relatedEntityType}/${item.relatedEntityId}`;
  }
  return '/notifications'; // A page with all notifications
};

const isExternalLink = (link: string) => {
  return link.startsWith('http');
};


interface ImportantUpdatesProps {
  updates: any[] | null;
  isLoading: boolean;
}

export function ImportantUpdates({ updates, isLoading }: ImportantUpdatesProps) {
  if (isLoading) {
    return (
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Important <span className="text-primary">Updates</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Stay informed about answer keys, exam dates, and application deadlines.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-3xl">
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        </div>
      </section>
    );
  }

  const hasUpdates = updates && updates.length > 0;

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Important <span className="text-primary">Updates</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Stay informed about answer keys, exam dates, and application deadlines.
          </p>
        </div>
        
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
                  <div className="relative bg-red-500 p-1.5 rounded-full text-white">
                      <List className="h-4 w-4" />
                  </div>
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">
                Notice Board
              </h3>
            </div>
            
            <div className="p-0 relative h-[320px] overflow-hidden bg-white">
              {!hasUpdates ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                    <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                        <List className="h-8 w-8 text-slate-300" />
                    </div>
                    <h4 className="text-lg font-semibold text-slate-700">All Caught Up!</h4>
                    <p className="text-slate-500 mt-1">There are no urgent notices at the moment.</p>
                </div>
              ) : (
                <>
                  <style dangerouslySetInnerHTML={{__html: `
                    @keyframes marquee-vertical {
                      0% { transform: translateY(0); }
                      100% { transform: translateY(-50%); }
                    }
                    @keyframes shine {
                      from { transform: translateX(-100%); }
                      to { transform: translateX(100%); }
                    }
                    .animate-marquee-vertical {
                      animation: marquee-vertical 25s linear infinite;
                    }
                    .animate-marquee-vertical:hover {
                      animation-play-state: paused;
                    }
                    .badge-shine {
                      position: relative;
                      overflow: hidden;
                    }
                    .badge-shine::after {
                      content: "";
                      position: absolute;
                      top: 0; left: 0; width: 100%; height: 100%;
                      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
                      animation: shine 1.5s infinite;
                    }
                  `}} />
                  {/* Only duplicate twice for a seamless loop without over-filling */}
                  <ul className="animate-marquee-vertical hover:cursor-pointer divide-y divide-slate-100 absolute w-full top-0 left-0">
                    {[...updates, ...updates].map((update, index) => {
                      const link = getNewsItemLink(update);
                      const isExternal = isExternalLink(link);
                      // Mark as new if it was posted in the last 3 days
                      const isRecent = index < updates.length && (index === 0 || (update as any).type === 'News');
                      
                      return (
                        <li key={`${update.id}-${index}`}>
                          <Link
                            href={link}
                            target={isExternal ? '_blank' : '_self'}
                            rel={isExternal ? 'noopener noreferrer' : ''}
                            className="group flex items-start gap-3 p-3.5 sm:px-6 transition-colors hover:bg-slate-50"
                          >
                            <div className="mt-1.5 flex-shrink-0">
                               <div className="h-1.5 w-1.5 rounded-full bg-slate-400 group-hover:bg-primary transition-colors"></div>
                            </div>
                            <div className="flex-1 min-w-0 flex items-start justify-between gap-2">
                               <div className="flex items-start gap-2">
                                  <h4 className="text-[14px] font-semibold text-slate-800 group-hover:text-primary transition-colors leading-tight">
                                    {update.title}
                                  </h4>
                                  {(update.isNew || isRecent) && (
                                      <span className="shrink-0 inline-flex mt-0.5 items-center text-[9px] font-black text-white uppercase tracking-widest bg-red-600 px-1.5 py-0.5 rounded shadow-sm badge-shine">
                                          NEW
                                      </span>
                                  )}
                               </div>
                               <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.preventDefault()}>
                                  <ShareButton 
                                    title={update.title} 
                                    url={link} 
                                    variant="ghost" 
                                    size="icon"
                                    showText={false}
                                    className="h-7 w-7 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-full"
                                  />
                               </div>
                            </div>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
