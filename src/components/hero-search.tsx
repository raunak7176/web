"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Search,
  LoaderCircle,
  X,
  ArrowRight,
  Briefcase,
  Award,
  BookUser,
  KeySquare,
  BookOpen,
  GraduationCap,
  TrendingUp,
  History,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useDebounce } from "@/hooks/use-debounce"
import { useFirestore } from "@/firebase"
import {
  collection,
  query,
  limit,
  getDocs,
} from "firebase/firestore"
import type { SearchResult, BreakingNews } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"

const placeholders = [
  "Search for SSC CGL job...",
  "Find Railway Group D admit card...",
  "Look up UPSC Final Result...",
  "Search for PM Scholarship...",
  "Find NEET answer key...",
  "Get banking exam syllabus...",
]

const popularSearches = [
  "SSC CGL", "Railway Group D", "UPSC", "UP Police", "IBPS PO",
  "Agniveer", "Bihar STET", "REET 2024", "MP Police", "CTET July",
  "NEET UG", "JEE Mains", "Navy SSR", "SSC GD", "SBI Clerk"
]

type SearchableCollection =
  | "jobs"
  | "results"
  | "admit_cards"
  | "answer-keys"
  | "syllabus"
  | "other_exams"

const collectionDetails: Record<
  SearchableCollection,
  {
    icon: React.ElementType
    dateField: string
    urlPrefix: string
    category: SearchResult["category"]
    color: string
    bgColor: string
  }
> = {
  jobs: {
    icon: Briefcase,
    dateField: "postedDate",
    urlPrefix: "/jobs",
    category: "Job",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
  },
  results: {
    icon: Award,
    dateField: "postedDate",
    urlPrefix: "/results",
    category: "Result",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  admit_cards: {
    icon: BookUser,
    dateField: "postedDate",
    urlPrefix: "/admit-cards",
    category: "Admit Card",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  "answer-keys": {
    icon: KeySquare,
    dateField: "postedDate",
    urlPrefix: "/answer-keys",
    category: "Answer Key",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  syllabus: {
    icon: BookOpen,
    dateField: "postedDate",
    urlPrefix: "/syllabus",
    category: "Syllabus",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  other_exams: {
    icon: GraduationCap,
    dateField: "postedDate",
    urlPrefix: "/other-exams",
    category: "Other Exam",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
}

const toDate = (date: any): Date => {
  if (!date) return new Date(0);
  if (typeof date === 'object' && date.seconds) return new Date(date.seconds * 1000);
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date(0);
    return d;
  } catch (e) {
    return new Date(0);
  }
};

interface HeroSearchProps {
  updates?: (Partial<BreakingNews> & { type: string })[] | null;
}

export function HeroSearch({ updates }: HeroSearchProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [setIndex, setSetIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const searchContainerRef = useRef<HTMLDivElement>(null)

  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  const db = useFirestore()
  const router = useRouter()

  // Keyword sets of 5
  const keywordSets = Array.from({ length: 3 }, (_, i) => popularSearches.slice(i * 5, (i + 1) * 5))

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setSetIndex((prev) => (prev + 1) % keywordSets.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [keywordSets.length])

  const performSearch = useCallback(async () => {
    if (!debouncedSearchQuery || debouncedSearchQuery.length < 2) {
      setResults([])
      setIsDropdownOpen(false)
      return
    }
    setIsLoading(true)
    setIsDropdownOpen(true)
    setHighlightedIndex(-1)

    const collectionsToSearch = Object.keys(collectionDetails) as SearchableCollection[]
    const searchPromises = collectionsToSearch.map(async (collectionName) => {
      const details = collectionDetails[collectionName]
      const q = query(collection(db, collectionName), limit(50))
      const snapshot = await getDocs(q)
      return snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() } as any))
        .filter((item) => item.title?.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
        .map((item: any): SearchResult => ({
          id: item.id,
          title: item.title,
          url: item.detailsUrl || `${details.urlPrefix}/${item.slug || item.id}`,
          category: details.category,
          date: item[details.dateField] || item.postedDate || item.createdAt,
        }))
    })

    try {
      const allResults = await Promise.all(searchPromises)
      const flattenedResults = allResults.flat()
      flattenedResults.sort((a, b) => toDate(b.date).getTime() - toDate(a.date).getTime())
      setResults(flattenedResults.slice(0, 6))
    } catch (error) {
      console.error("Search failed:", error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [debouncedSearchQuery, db])

  useEffect(() => {
    performSearch()
  }, [performSearch])
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setHighlightedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1))
    } else if (e.key === "Enter") {
      if (highlightedIndex >= 0 && results[highlightedIndex]) {
        router.push(results[highlightedIndex].url)
      } else if (searchQuery.trim()) {
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      }
    } else if (e.key === "Escape") {
      setIsDropdownOpen(false)
    }
  }

  const getCollectionDetails = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('job')) return collectionDetails.jobs;
    if (cat.includes('result')) return collectionDetails.results;
    if (cat.includes('admit')) return collectionDetails.admit_cards;
    if (cat.includes('answer')) return collectionDetails['answer-keys'];
    if (cat.includes('syllabus')) return collectionDetails.syllabus;
    if (cat.includes('other') || cat.includes('exam')) return collectionDetails.other_exams;
    return collectionDetails.jobs;
  }

  return (
    <section className="bg-[#FF9933] text-slate-900 py-10 sm:py-14 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] pointer-events-none"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full text-center space-y-8">
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-[10px] sm:text-xs font-bold text-slate-900 backdrop-blur-sm"
            >
              <Sparkles className="size-3 text-[#002147]" />
              Trusted by 50K+ Job Aspirants
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-headline font-black tracking-tighter leading-tight w-full"
            >
              F<span className="relative inline-block">ı<span className="absolute left-1/2 -translate-x-1/2 -top-[0.1em] flex h-[0.22em] w-[0.22em]"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span><span className="relative inline-flex rounded-full h-[0.22em] w-[0.22em] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,1)]"></span></span></span>nd Your <span className="italic">Dream</span> Government Job
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm sm:text-base text-slate-900/70 font-bold max-w-2xl mx-auto"
            >
              Get real-time updates on latest jobs, exam results, and career opportunities.
            </motion.p>
          </div>

          <div ref={searchContainerRef} className="relative max-w-3xl mx-auto px-2">
            <form onSubmit={(e) => { e.preventDefault(); if(searchQuery.trim()) router.push(`/search?q=${encodeURIComponent(searchQuery)}`) }}>
              <div className="relative rounded-xl border border-black/10 bg-white p-1 shadow-lg focus-within:shadow-xl transition-all">
                <div className="flex items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder={placeholders[placeholderIndex]}
                      className="h-12 w-full bg-transparent pl-11 pr-10 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none font-semibold"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setIsDropdownOpen(true)}
                      onKeyDown={handleKeyDown}
                      autoComplete="off"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      {isLoading && <LoaderCircle className="animate-spin size-4 text-[#002147]" />}
                      {searchQuery && !isLoading && (
                        <button type="button" onClick={() => setSearchQuery("")} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                          <X className="size-4 text-slate-400" />
                        </button>
                      )}
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="h-10 px-6 ml-1 rounded-lg bg-[#002147] text-sm font-bold text-white hover:bg-[#00152e] transition-all hidden sm:flex items-center gap-2"
                  >
                    Search
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full h-11 mt-2 rounded-lg bg-[#002147] text-sm font-bold text-white sm:hidden"
              >
                Search
              </Button>
            </form>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-full mt-2 w-full rounded-xl border border-slate-200 bg-white/98 backdrop-blur-md shadow-2xl z-[60] overflow-hidden"
                >
                  {results.length > 0 ? (
                    <div className="p-1">
                      <div className="px-3 py-2 border-b border-slate-50 flex items-center justify-between">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <TrendingUp className="size-3" /> Search Results
                         </span>
                      </div>
                      <ul className="py-1">
                        {results.map((item, index) => {
                          const details = getCollectionDetails(item.category);
                          const Icon = details.icon;
                          return (
                            <li key={item.id}>
                              <Link
                                href={item.url}
                                className={cn(
                                  "flex items-center gap-3 px-3 py-2.5 transition-all text-sm",
                                  index === highlightedIndex ? "bg-[#002147] text-white" : "hover:bg-slate-50"
                                )}
                                onMouseMove={() => setHighlightedIndex(index)}
                              >
                                <div className={cn("p-1.5 rounded-lg", index === highlightedIndex ? "bg-white/20" : details.bgColor)}>
                                  <Icon className={cn("size-4", index === highlightedIndex ? "text-white" : details.color)} />
                                </div>
                                <div className="flex-1 truncate">
                                  <p className="font-bold truncate">{item.title}</p>
                                  <span className={cn("text-[10px] font-medium opacity-70", index === highlightedIndex ? "text-white" : details.color)}>
                                    {item.category} • {toDate(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                                  </span>
                                </div>
                                <ExternalLink className="size-3 opacity-30" />
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                      <Link href={`/search?q=${encodeURIComponent(searchQuery)}`} className="block w-full py-2 text-center text-xs font-bold text-[#002147] bg-slate-50 hover:bg-slate-100 transition-colors">
                        View All Results
                      </Link>
                    </div>
                  ) : debouncedSearchQuery && !isLoading ? (
                    <div className="p-8 text-center">
                      <p className="text-sm font-bold text-slate-900">No matching updates found.</p>
                      <p className="text-xs text-slate-400 mt-1">Try searching for SSC, UPSC or Results.</p>
                    </div>
                  ) : updates && updates.length > 0 ? (
                    <div className="p-1">
                      <p className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">Latest Updates</p>
                      <ul className="py-1">
                        {updates.slice(0, 5).map((update, idx) => (
                           <li key={idx}>
                             <Link href={`/jobs/${update.slug}`} className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 transition-all text-sm">
                               <div className="p-1.5 rounded-lg bg-orange-50 text-orange-600">
                                 <Sparkles className="size-4" />
                               </div>
                               <p className="font-bold truncate text-slate-700">{update.title}</p>
                             </Link>
                           </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-center gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900/60 uppercase tracking-wider">
              <TrendingUp className="size-3" />
              Popular Searches
            </div>
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl px-4">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={setIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex flex-wrap justify-center gap-2"
                >
                  {keywordSets[setIndex].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-1.5 rounded-lg bg-white/20 border border-white/40 text-xs font-bold text-slate-900 hover:bg-white/40 hover:scale-105 transition-all shadow-sm backdrop-blur-sm"
                    >
                      {term}
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </section>
  )
}
