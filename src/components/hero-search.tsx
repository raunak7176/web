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

export function HeroSearch() {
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
      const q = query(collection(db, collectionName), limit(10))
      const snapshot = await getDocs(q)
      return snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter((item: any) =>
          item.title?.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
        )
        .map(
          (item: any): SearchResult => ({
            id: item.id,
            title: item.title,
            url: `${details.urlPrefix}/${item.id}`,
            category: details.category,
            date: item[details.dateField] || item.createdAt || item.postedDate,
          })
        )
    })

    try {
      const allResults = await Promise.all(searchPromises)
      const flattenedResults = allResults.flat()
      flattenedResults.sort((a, b) => {
          const dateA = a.date?.seconds ? a.date.seconds * 1000 : new Date(a.date).getTime();
          const dateB = b.date?.seconds ? b.date.seconds * 1000 : new Date(b.date).getTime();
          return dateB - dateA;
      });
      setResults(flattenedResults.slice(0, 8))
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
            </div>
          </form>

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
                </div>
              ) : null}
            </div>
          )}
        </div>

         <div className="mx-auto mt-6 sm:mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs sm:text-sm font-semibold mr-1 sm:mr-2 text-accent-foreground/90">Popular:</span>
            {popularSearches.map(term => (
              <Button key={term} variant="outline" size="sm" className="h-7 sm:h-9 rounded-full bg-white/10 border-white/20 text-white hover:bg-white/30 text-[10px] sm:text-xs" onClick={() => setSearchQuery(term)}>
                {term}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
