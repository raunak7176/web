"use client";

import { useEffect, useState } from 'react';
import { Hourglass } from 'lucide-react';

interface CountdownProps {
  lastDateStr?: string;
}

export function CountdownBanner({ lastDateStr }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    expired: boolean;
  } | null>(null);

  useEffect(() => {
    if (!lastDateStr) return;

    const calculateTimeLeft = () => {
      const targetDate = new Date(lastDateStr);
      if (isNaN(targetDate.getTime())) return null;

      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        expired: false,
      };
    };

    // Initial calc
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [lastDateStr]);

  if (!timeLeft || timeLeft.expired) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white p-4 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-full animate-pulse">
          <Hourglass className="w-6 h-6 text-white" />
        </div>
        <div>
          <h4 className="font-extrabold uppercase text-xs tracking-wider">Application Closing Soon</h4>
          <p className="text-sm opacity-90">Hurry! Don't miss the deadline.</p>
        </div>
      </div>
      <div className="flex gap-3 text-center">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hrs', value: timeLeft.hours },
          { label: 'Mins', value: timeLeft.minutes },
          { label: 'Secs', value: timeLeft.seconds },
        ].map((item, index) => (
          <div key={index} className="bg-black/20 px-3 py-2 rounded-lg backdrop-blur-sm min-w-[50px]">
            <span className="block text-lg font-black leading-none mb-1">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest opacity-75">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
