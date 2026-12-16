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

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [lastDateStr]);

  if (!timeLeft || timeLeft.expired) return null;

  const units = [
    { label: 'Days', short: 'd', value: timeLeft.days },
    { label: 'Hrs', short: 'h', value: timeLeft.hours },
    { label: 'Mins', short: 'm', value: timeLeft.minutes },
    { label: 'Secs', short: 's', value: timeLeft.seconds },
  ];

  return (
    <>
      {/* Mobile Compact 1-Line Bar */}
      <div className="md:hidden bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-3 py-2 rounded-lg shadow-sm flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Hourglass className="w-3.5 h-3.5 shrink-0 animate-pulse" />
          <span className="text-[11px] font-extrabold uppercase tracking-wide truncate">
            Closing In
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {units.map((item, index) => (
            <span
              key={index}
              className="bg-black/20 px-1.5 py-0.5 rounded text-[11px] font-black tabular-nums"
            >
              {String(item.value).padStart(2, '0')}
              <span className="text-[9px] font-bold opacity-85 ml-0.5">{item.short}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Desktop Full Banner */}
      <div className="hidden md:flex bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white p-4 rounded-xl shadow-md flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full animate-pulse">
            <Hourglass className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-extrabold uppercase text-xs tracking-wider">Application Closing Soon</h4>
            <p className="text-sm opacity-90">Hurry! Don&apos;t miss the deadline.</p>
          </div>
        </div>
        <div className="flex gap-3 text-center">
          {units.map((item, index) => (
            <div key={index} className="bg-black/20 px-3 py-2 rounded-lg backdrop-blur-sm min-w-[50px]">
              <span className="block text-lg font-black leading-none mb-1 tabular-nums">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-widest opacity-75">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
