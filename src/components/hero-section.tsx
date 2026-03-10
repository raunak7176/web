import { Badge } from "@/components/ui/badge"
import { HeroSearch } from "@/components/hero-search"
import { StatsCounter } from "@/components/stats-counter"
import { ShieldCheck } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-gray-100" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white" />
      
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 md:pb-20 md:pt-20 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Badge
            variant="outline"
            className="mb-6 gap-1.5 rounded-full border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary"
          >
            <ShieldCheck className="size-3.5" />
            {"India's #1 Sarkari Job Portal"}
          </Badge>

          <h1
            id="hero-heading"
            className="max-w-4xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            {"सरकारी नौकरी का"}
            <span className="text-primary block mt-2">
              {"सबसे भरोसेमंद साथी"}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:mt-5 md:text-lg">
            Your most trusted companion for government jobs. Get instant alerts
            for the latest vacancies, admit cards, results & exam updates
            across all Indian states and departments.
          </p>

          <div className="mt-8 w-full md:mt-10">
            <HeroSearch />
          </div>

          <StatsCounter />
        </div>
      </div>
    </section>
  )
}
