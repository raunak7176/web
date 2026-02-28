
'use client';

import { useState } from 'react';
import { Search, Sparkles, Filter, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { intelligentJobSearch } from '@/ai/flows/intelligent-job-search';
import { Badge } from '@/components/ui/badge';

export function Hero() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchAIResult, setSearchAIResult] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      const interpretation = await intelligentJobSearch({ query });
      setSearchAIResult(interpretation);
      // In a real app, you'd then use interpretation.categories and interpretation.keywords 
      // to perform actual database queries.
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-6 py-1.5 px-4 font-semibold text-primary border-primary/20 bg-primary/5">
          <Sparkles className="w-3.5 h-3.5 mr-2 text-accent" />
          Powered by Intelligent Search AI
        </Badge>
        
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-6 leading-tight">
          Your Direct Compass to <br />
          <span className="text-accent">Career Success</span>
        </h1>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          The most reliable portal for latest government jobs, exam results, admit cards, and scholarships. Faster, cleaner, and smarter.
        </p>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. latest bank jobs released this week"
              className="pl-12 pr-32 h-14 md:h-16 text-lg rounded-2xl border-2 border-primary/10 bg-white shadow-xl focus-visible:ring-accent group-hover:border-primary/20 transition-all"
            />
            <Button 
              type="submit" 
              className="absolute right-2 h-10 md:h-12 rounded-xl px-6 bg-primary hover:bg-primary/90 font-bold"
              disabled={isSearching}
            >
              {isSearching ? 'Analyzing...' : 'Search'}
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

        {searchAIResult && (
          <div className="mt-8 p-6 bg-white rounded-3xl border border-accent/20 shadow-lg text-left max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline font-bold text-primary flex items-center">
                <Filter className="w-4 h-4 mr-2 text-accent" />
                AI-Interpreted Search Filters
              </h3>
              <Badge variant="outline" className="text-[10px] uppercase tracking-tighter">AI Analysis</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Categories</p>
                <div className="flex flex-wrap gap-1">
                  {searchAIResult.categories.map((c: string) => (
                    <Badge key={c} variant="secondary" className="bg-primary/5 text-primary text-[10px]">{c.replace('_', ' ')}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Timeframe</p>
                <Badge variant="outline" className="text-[10px]">{searchAIResult.timeframe || 'Latest'}</Badge>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground italic">
              <span>Showing results for: "{searchAIResult.originalQuery}"</span>
              <Button variant="link" size="sm" className="text-accent p-0 h-auto font-bold text-xs">
                View All Results <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
