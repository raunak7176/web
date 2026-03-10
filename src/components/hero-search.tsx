"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSearch() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    router.push(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto w-full max-w-2xl"
    >
      <div className="relative rounded-2xl border border-gray-200 bg-white p-2 shadow-lg shadow-primary/10">
        <div className="flex items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search jobs... e.g. SSC CGL, Railway, Bank PO"
              className="h-14 w-full rounded-xl bg-transparent pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              aria-label="Search government jobs"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-14 shrink-0 rounded-xl bg-primary px-8 text-base font-bold text-primary-foreground shadow-md hover:bg-primary/90"
          >
            Search
          </Button>
        </div>
      </div>
    </form>
  )
}
