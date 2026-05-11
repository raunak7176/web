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
} from "lucide-react"
import { useDebounce } from "@/hooks/use-debounce"
import { useFirestore } from "@/firebase"
import {
  collection,
  query,
  limit,
  getDocs,
} from "firebase/firestore"
import type { SearchResult } from "@/lib/types"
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
  "SSC Jobs",
  "Railway Jobs",
  "UP Police",
  "Bank Jobs",
  "UPSC",
]

type SearchableCollection =
  | "jobs"
  | "results"
  | "admit_cards"
  | "answer-keys"
  | "syllabus"
  | "other_exams"
<<<<<<< HEAD
=======

const filters: { label: string; value: SearchableCollection | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Jobs", value: "jobs" },
  { label: "Results", value: "results" },
  { label: "Admit Cards", value: "admit_cards" },
  { label: "Answer Keys", value: "answer-keys" },
]
>>>>>>> 814635aa7cf5838895836361524668522dc318ab

const collectionDetails: Record<
  SearchableCollection,
  {
    icon: React.ElementType
    dateField: string
    urlPrefix: string
    category: SearchResult["category"]
  }
> = {
  jobs: {
    icon: Briefcase,
    dateField: "postedDate",
    urlPrefix: "/jobs",
    category: "Job",
  },
  results: {
    icon: Award,
    dateField: "postedDate",
    urlPrefix: "/results",
    category: "Result",
  },
  admit_cards: {
    icon: BookUser,
    dateField: "postedDate",
    urlPrefix: "/admit-cards",
    category: "Admit Card",
  },
  "answer-keys": {
    icon: KeySquare,
    dateField: "postedDate",
    urlPrefix: "/answer-keys",
    category: "Answer Key",
  },
  syllabus: {
    icon: BookOpen,
    dateField: "postedDate",
    urlPrefix: "/syllabus",
    category: "Syllabus",
  },
  other_exams: {
    icon: GraduationCap,
    dateField: "postedDate",
    urlPrefix: "/other-exams",
    category: "Other Exam",
  },
}

// Helper function to convert Firestore Timestamps or strings to Date objects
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

import { motion, AnimatePresence } from "framer-motion"

interface HeroSearchProps {
  updates?: BreakingNews[] | null;
}

export function HeroSearch({ updates }: HeroSearchProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const searchContainerRef = useRef<HTMLDivElement>(null)

  const debouncedSearchQuery = useDebounce(searchQuery, 300)
  const db = useFirestore()
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prevIndex) => (prevIndex + 1) % placeholders.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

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
<<<<<<< HEAD
      const q = query(collection(db, collectionName), limit(10))
=======
      const q = query(collection(db, collectionName), limit(100))
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
      const snapshot = await getDocs(q)
      return snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
<<<<<<< HEAD
        }))
        .filter((item: any) =>
=======
        } as any))
        .filter((item) =>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
          item.title?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
        )
        .map(
          (item: any): SearchResult => ({
            id: item.id,
            title: item.title,
            url: item.detailsUrl || `${details.urlPrefix}/${item.slug || item.id}`,
            category: details.category,
<<<<<<< HEAD
            date: item[details.dateField] || item.createdAt || item.postedDate,
=======
            date: item[details.dateField] || item.postedDate || item.createdAt,
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
          })
        )
    })

    try {
      const allResults = await Promise.all(searchPromises)
      const flattenedResults = allResults.flat()
<<<<<<< HEAD
      flattenedResults.sort((a, b) => {
          const dateA = a.date?.seconds ? a.date.seconds * 1000 : new Date(a.date).getTime();
          const dateB = b.date?.seconds ? b.date.seconds * 1000 : new Date(b.date).getTime();
          return dateB - dateA;
      });
      setResults(flattenedResults.slice(0, 8))
=======
      flattenedResults.sort(
        (a, b) => toDate(b.date).getTime() - toDate(a.date).getTime()
      )
      setResults(flattenedResults.slice(0, 10))
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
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
      } else {
        router.push(`/search?q=${searchQuery}`)
      }
    } else if (e.key === "Escape") {
      setIsDropdownOpen(false)
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(searchQuery.trim()){
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  }

  return (
<<<<<<< HEAD
    <section className="bg-accent text-accent-foreground py-10 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-accent-foreground mb-4 leading-tight">
            Find Your Dream Government Job
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-accent-foreground/80 mb-8 md:mb-12 max-w-2xl mx-auto">
            Search jobs, results, admit cards, and all exam updates from one place.
          </p>
        </div>

        <div ref={searchContainerRef} className="mx-auto max-w-3xl relative">
          <form onSubmit={handleFormSubmit}>
            <div className="relative rounded-2xl border border-border bg-white p-1.5 sm:p-2 shadow-2xl">
              <div className="flex items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 sm:left-3.5 top-1/2 size-4 sm:size-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={placeholders[placeholderIndex]}
                    className="h-12 sm:h-14 w-full rounded-xl bg-transparent pl-9 sm:pl-11 pr-12 sm:pr-24 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsDropdownOpen(true)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    {isLoading && <LoaderCircle className="animate-spin text-primary size-4 sm:size-5" />}
                    {searchQuery && !isLoading && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 sm:h-8 sm:w-8 rounded-full"
                        onClick={() => setSearchQuery("")}
                      >
                        <X className="size-3 sm:size-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-10 sm:h-14 shrink-0 rounded-xl bg-primary px-4 sm:px-8 text-sm sm:text-base font-bold text-primary-foreground shadow-md hover:bg-primary/90 hidden xs:flex"
                >
                  Search
                </Button>
              </div>
=======
    <section className="bg-[#FF9933] text-slate-900 py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
      
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="w-full text-center space-y-10">
          
          {/* CONTENT & SEARCH */}
          <div className="w-full space-y-10">
            <div className="flex flex-col items-center gap-6">
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-headline font-black tracking-tight leading-[1.1] w-full px-2 sm:px-4">
                <span className="whitespace-nowrap">F<span className="relative inline-block">ı<span className="absolute left-1/2 -translate-x-1/2 -top-[0.1em] flex h-[0.22em] w-[0.22em]"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span><span className="relative inline-flex rounded-full h-[0.22em] w-[0.22em] bg-red-600 shadow-[0_0_15px_rgba(220,38,38,1)]"></span></span></span>nd</span> Your <span className="italic">Dream</span> Government Job
              </h1>
              <p className="text-base sm:text-lg text-slate-900/80 font-semibold max-w-3xl mx-auto">
                Search jobs, results, admit cards, and all exam updates from one place.
              </p>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
            </div>

<<<<<<< HEAD
          {isDropdownOpen && (
            <div className="absolute top-full mt-2 w-full rounded-xl border bg-white p-2 shadow-2xl z-50 max-h-[60vh] overflow-y-auto">
              {results.length > 0 ? (
                 <ul>
                  {results.map((item, index) => {
                    const Icon = collectionDetails[item.category.toLowerCase().replace(' ', '_') as SearchableCollection]?.icon || Briefcase;
                    return (
                      <li key={`${item.id}-${item.category}`}>
                        <Link
                          href={item.url}
                          className={cn(
                            "group flex items-center gap-3 sm:gap-4 rounded-lg p-2.5 sm:p-3 text-xs sm:text-sm transition-colors",
                            index === highlightedIndex ? "bg-primary/10" : "hover:bg-primary/5"
                          )}
                          onMouseMove={() => setHighlightedIndex(index)}
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <div className="rounded-md bg-primary/10 p-1.5 shrink-0">
                            <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-foreground truncate">{item.title}</p>
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-bold uppercase text-primary/80 tracking-wider">[{item.category}]</span>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hidden sm:block" />
                        </Link>
                      </li>
                    )
                  })}
                 </ul>
              ) : debouncedSearchQuery && !isLoading ? (
                <div className="p-6 sm:p-8 text-center">
                  <p className="font-semibold text-foreground text-sm sm:text-base">No results found for "{debouncedSearchQuery}"</p>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground">Try different keywords or browse categories.</p>
=======
            <div ref={searchContainerRef} className="relative max-w-4xl mx-auto px-4">
              <form onSubmit={handleFormSubmit}>
                <div className="relative rounded-full border border-black/5 bg-white p-1.5 shadow-xl shadow-black/5">
                  <div className="flex items-center">
                    <div className="relative flex-1">
                      <Search className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder={placeholders[placeholderIndex]}
                        className="h-14 w-full rounded-full bg-transparent pl-14 pr-20 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none font-semibold"
                        aria-label="Search government jobs"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setIsDropdownOpen(true)}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        {isLoading && <LoaderCircle className="animate-spin text-[#002147]" />}
                        {searchQuery && !isLoading && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 rounded-full text-slate-400 hover:text-slate-600"
                            onClick={() => setSearchQuery("")}
                          >
                            <X className="size-5" />
                          </Button>
                        )}
                        <Button
                          type="submit"
                          size="icon"
                          className="h-10 w-10 rounded-full bg-[#002147] text-white shadow-md hover:bg-[#00152e] sm:hidden"
                        >
                          <Search className="size-5" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="h-14 shrink-0 rounded-full bg-[#002147] px-8 text-base font-bold text-white shadow-md hover:bg-[#00152e] hidden sm:flex transition-all active:scale-95"
                    >
                      Search
                    </Button>
                  </div>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
                </div>
              </form>

<<<<<<< HEAD
         <div className="mx-auto mt-6 sm:mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs sm:text-sm font-semibold mr-1 sm:mr-2 text-accent-foreground/90">Popular:</span>
            {popularSearches.map(term => (
              <Button key={term} variant="outline" size="sm" className="h-7 sm:h-9 rounded-full bg-white/10 border-white/20 text-white hover:bg-white/30 text-[10px] sm:text-xs" onClick={() => setSearchQuery(term)}>
                {term}
              </Button>
            ))}
=======
              {isDropdownOpen && (
                <div className="absolute top-full mt-2 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-2xl z-[60] max-h-[60vh] overflow-y-auto">
                  {results.length > 0 ? (
                     <ul>
                      {results.map((item, index) => {
                        const Icon = collectionDetails[item.category.toLowerCase().replace(' ', '_') as SearchableCollection]?.icon || Briefcase;
                        return (
                          <li key={`${item.id}-${item.category}`}>
                            <Link
                              href={item.url}
                              className={cn(
                                "group flex items-center gap-4 rounded-lg p-3 text-sm transition-colors",
                                index === highlightedIndex ? "bg-slate-50" : "hover:bg-slate-50"
                              )}
                              onMouseMove={() => setHighlightedIndex(index)}
                            >
                              <div className="rounded-md bg-primary/5 p-1.5 group-hover:bg-primary/10 transition-colors">
                                <Icon className="h-4 w-4 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-slate-900 truncate">{item.title}</p>
                                <div className="flex items-center gap-2">
                                   <span className="text-[10px] font-bold uppercase text-primary tracking-wider">{item.category}</span>
                                   <span className="text-[10px] text-slate-400 font-medium">{toDate(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                </div>
                              </div>
                              <ArrowRight className="h-4 w-4 text-slate-300 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                            </Link>
                          </li>
                        )
                      })}
                     </ul>
                  ) : debouncedSearchQuery && !isLoading ? (
                    <div className="p-8 text-center">
                      <p className="font-bold text-slate-900">No results found for "{debouncedSearchQuery}"</p>
                      <p className="mt-1 text-sm text-slate-500">Try keywords like SSC, Railway, or specific exams.</p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="text-sm font-bold text-slate-900/70">Popular:</span>
              {popularSearches.map(term => (
                <button 
                  key={term} 
                  className="px-4 py-1.5 rounded-full bg-transparent border border-slate-900/20 text-sm font-semibold text-slate-900 hover:bg-slate-900/5 transition-all"
                  onClick={() => setSearchQuery(term)}
                >
                  {term}
                </button>
              ))}
            </div>
>>>>>>> 814635aa7cf5838895836361524668522dc318ab
          </div>
        </div>
      </div>
    </section>
  )
}
