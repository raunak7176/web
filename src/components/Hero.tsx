
'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, GraduationCap, ShieldCheck, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { motion, useSpring, useInView } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from 'react';

function AnimatedStat({ value, label }: { value: number; label: string }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useSpring(0, { damping: 20, stiffness: 100 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    const unsubscribe = motionValue.on("change", (latest) => {
      if (ref.current) {
        (ref.current as any).textContent = Math.round(latest).toLocaleString();
      }
    });
    return unsubscribe;
  }, [motionValue]);

  return (
    <div className="text-center">
      <p className="text-4xl md:text-5xl font-bold text-white">
        <span ref={ref}>0</span>+
      </p>
      <p className="text-sm md:text-base text-blue-200">{label}</p>
    </div>
  );
}

export function Hero() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-800 via-primary to-blue-900 overflow-hidden py-20">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[150px] -ml-48 -mb-48" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-7xl font-headline font-extrabold text-white mb-4 tracking-tight leading-[1.1]">
            सरकारी नौकरी का सबसे भरोसेमंद साथी
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100/90 font-medium mb-10">
            India's Most Trusted Government Job Portal
          </p>

          <form onSubmit={handleSearch} className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 max-w-4xl mx-auto mb-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="md:col-span-2 relative flex items-center">
                <Search className="w-5 h-5 absolute left-4 text-gray-400" />
                <Input
                  id="job-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for any job..."
                  className="border-none shadow-none focus-visible:ring-0 text-base h-14 w-full bg-white/10 text-white placeholder:text-gray-300 rounded-lg pl-12"
                />
              </div>

              <Select>
                <SelectTrigger className="h-14 bg-white/10 text-white border-none rounded-lg text-base">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ssc">SSC</SelectItem>
                  <SelectItem value="railway">Railway</SelectItem>
                  <SelectItem value="banking">Banking</SelectItem>
                </SelectContent>
              </Select>
              
              <Button 
                type="submit" 
                size="lg"
                className="bg-accent hover:bg-orange-700 text-white font-bold h-14 text-lg rounded-lg shadow-lg"
              >
                Search
              </Button>
            </div>
          </form>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-2 text-white font-medium text-sm">
                <ShieldCheck className="w-5 h-5 text-green-400" /> Verified Links
            </div>
            <div className="flex items-center justify-center gap-2 text-white font-medium text-sm">
                <CheckCircle className="w-5 h-5 text-green-400" /> Daily Updates
            </div>
             <div className="flex items-center justify-center gap-2 text-white font-medium text-sm">
                <MapPin className="w-5 h-5 text-green-400" /> All India Coverage
            </div>
             <div className="flex items-center justify-center gap-2 text-white font-medium text-sm">
                <GraduationCap className="w-5 h-5 text-green-400" /> All Qualifications
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto pt-10 border-t border-white/10">
            <AnimatedStat value={50000} label="Active Jobs" />
            <AnimatedStat value={1000000} label="Students Helped" />
            <AnimatedStat value={100} label="% Free Service" />
          </div>

        </motion.div>
      </div>
    </section>
  );
}
