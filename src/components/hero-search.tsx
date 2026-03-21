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
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore"
import type {
  JobPosting,
  JobResult,
  AdmitCard,
  AnswerKey,
  Syllabus,
  Scholarship,
  SearchResult,
} from "@/lib/types"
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
  | "answer_keys"
  | "syllabus"
  | "scholarships"

const filters: { label: string; value: SearchableCollection | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Jobs", value: "jobs" },
  { label: "Results", value: "results" },
  { label: "Admit Cards", value: "admit_cards" },
  { label: "Answer Keys", value: "answer_keys" },
]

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
    dateField: "resultDate",
    urlPrefix: "/results",
    category: "Result",
  },
  admit_cards: {
    icon: BookUser,
    dateField: "releaseDate",
    urlPrefix: "/admit-cards",
    category: "Admit Card",
  },
  answer_keys: {
    icon: KeySquare,
    dateField: "releaseDate",
    urlPrefix: "/answer-keys",
    category: "Answer Key",
  },
  syllabus: {
    icon: BookOpen,
    dateField: "postedDate",
    urlPrefix: "/syllabus",
    category: "Syllabus",
  },
  scholarships: {
    icon: GraduationCap,
    dateField: "postedDate",
    urlPrefix: "/scholarships",
    category: "Scholarship",
  },
}

export function HeroSearch() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [activeFilter, setActiveFilter] = useState<
    SearchableCollection | "All"
  >("All")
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

    const collectionsToSearch: SearchableCollection[] =
      activeFilter === "All"
        ? (Object.keys(collectionDetails) as SearchableCollection[])
        : [activeFilter]

    const searchPromises = collectionsToSearch.map(async (collectionName) => {
      const details = collectionDetails[collectionName]
      const q = query(collection(db, collectionName), limit(5))
      const snapshot = await getDocs(q)
      return snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter((item) =>
          item.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
        )
        .map(
          (item): SearchResult => ({
            id: item.id,
            title: item.title,
            url: `${details.urlPrefix}/${item.id}`,
            category: details.category,
            date: item[details.dateField],
          })
        )
    })

    try {
      const allResults = await Promise.all(searchPromises)
      const flattenedResults = allResults.flat()
      flattenedResults.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
      setResults(flattenedResults.slice(0, 8))
    } catch (error) {
      console.error("Search failed:", error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [debouncedSearchQuery, db, activeFilter])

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
    <section className="bg-accent text-accent-foreground pt-16 sm:pt-20 lg:pt-24 pb-12">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-accent-foreground sm:text-5xl lg:text-7xl">
            <span className="block">Find Your Dream</span>
            <span className="block">Government Job</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-accent-foreground/80">
            Search jobs, results, admit cards, and all exam updates from one place.
          </p>
        </div>

        <div ref={searchContainerRef} className="mx-auto mt-10 max-w-2xl relative">
          <form onSubmit={handleFormSubmit}>
            <div className="relative rounded-2xl border border-border bg-white p-2 shadow-lg shadow-primary/10">
              <div className="flex items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder={placeholders[placeholderIndex]}
                    className="h-14 w-full rounded-xl bg-transparent pl-11 pr-24 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                    aria-label="Search government jobs"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsDropdownOpen(true)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    {isLoading && <LoaderCircle className="animate-spin text-primary" />}
                    {searchQuery && !isLoading && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => setSearchQuery("")}
                      >
                        <X className="size-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-14 shrink-0 rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground shadow-md hover:bg-primary/90 hidden sm:flex"
                >
                  Search
                </Button>
              </div>
            </div>
          </form>

          {isDropdownOpen && (
            <div className="absolute top-full mt-2 w-full rounded-xl border bg-white p-2 shadow-lg z-20">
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
                            index === highlightedIndex ? "bg-primary/10" : "hover:bg-primary/5"
                          )}
                          onMouseMove={() => setHighlightedIndex(index)}
                        >
                          <div className="rounded-md bg-primary/10 p-1.5">
                            <Icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground line-clamp-1">{item.title}</p>
                            <div className="flex items-center gap-2">
                               <span className="text-xs font-bold uppercase text-primary/80 tracking-wider">[{item.category}]</span>
                               <span className="text-xs text-muted-foreground">{new Date(item.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      </li>
                    )
                  })}
                 </ul>
              ) : debouncedSearchQuery && !isLoading ? (
                <div className="p-8 text-center">
                  <p className="font-semibold text-foreground">No results found for "{debouncedSearchQuery}"</p>
                  <p className="mt-2 text-sm text-muted-foreground">Try searching for something else or check out the latest updates.</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <Button variant="link" asChild><Link href="/jobs">Latest Jobs</Link></Button>
                    <Button variant="link" asChild><Link href="/results">Latest Results</Link></Button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

         <div className="mx-auto mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm font-semibold mr-2 text-accent-foreground/80">Popular:</span>
            {popularSearches.map(term => (
              <Button key={term} variant="outline" size="sm" className="rounded-full bg-white/20 border-white/30 text-white hover:bg-white/30" onClick={() => setSearchQuery(term)}>
                {term}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
