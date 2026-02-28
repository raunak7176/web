
'use client';

import { useState } from 'react';
import { Search, Mic } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const filterPills = [
  { id: 'ssc', label: 'SSC' },
  { id: 'railway', label: 'Railway' },
  { id: 'banking', label: 'Banking' },
  { id: 'defence', label: 'Defence' },
  { id: 'police', label: 'Police' },
  { id: 'state', label: 'State Govt' },
];

export function Hero() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[150px] -ml-48 -mb-48" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-7xl font-headline font-extrabold text-white mb-4 tracking-tight leading-[1.1]">
            भारत का सबसे भरोसेमंद <br />
            <span className="text-yellow-300">सरकारी नौकरी पोर्टल</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-50/90 font-medium mb-12">
            50,000+ Jobs | 10Lakh+ Users | 100% Free
          </p>

          <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto mb-8">
            <div className="bg-white rounded-[2rem] p-2 shadow-2xl flex items-center border border-white/20">
              <div className="pl-4 pr-2 text-gray-400">
                <Search className="w-6 h-6" />
              </div>
              <label htmlFor="job-search" className="sr-only">Search jobs, results, or admit cards</label>
              <Input
                id="job-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for jobs, results, or admit cards..."
                className="border-none shadow-none focus-visible:ring-0 text-lg h-12 w-full placeholder:text-gray-400 text-gray-900"
              />
              <div className="px-4 text-gray-400 cursor-pointer hover:text-blue-600 transition-colors">
                <Mic className="w-6 h-6" />
              </div>
              <Button 
                type="submit" 
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold h-12 md:h-14 px-8 rounded-2xl transition-all shadow-lg text-lg ml-2"
              >
                Search
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap justify-center gap-3">
            {filterPills.map((pill) => (
              <button
                key={pill.id}
                onClick={() => setQuery(pill.label)}
                className="bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-6 py-2.5 rounded-full backdrop-blur-md transition-all border border-white/10 hover:border-white/30"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
