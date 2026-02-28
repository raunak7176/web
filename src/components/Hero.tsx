'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

export function Hero() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    // Standard keyword search redirect
    router.push(`/search?q=${encodeURIComponent(query)}`);
    setTimeout(() => setIsSearching(false), 500);
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-6 py-1.5 px-4 font-semibold text-primary border-primary/20 bg-primary/5">
          Fast & Accurate Updates
        </Badge>
        
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-6 leading-tight">
          Your Direct Compass to <br />
          <span className="text-accent">Career Success</span>
        </h1>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          The most reliable portal for latest government jobs, exam results, admit cards, and scholarships. Faster, cleaner, and better.
        </p>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for jobs, results, or admit cards..."
              className="pl-12 pr-32 h-14 md:h-16 text-lg rounded-2xl border-2 border-primary/10 bg-white shadow-xl focus-visible:ring-accent group-hover:border-primary/20 transition-all"
            />
            <Button 
              type="submit" 
              className="absolute right-2 h-10 md:h-12 rounded-xl px-6 bg-primary hover:bg-primary/90 font-bold"
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>
          
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">Try:</span>
            {['SSC CGL Results', 'UPSC Admit Card', 'Engineering Scholarships', 'Latest Railway Jobs'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-border hover:border-accent hover:text-accent transition-all shadow-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}
