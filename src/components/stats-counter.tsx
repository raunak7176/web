"use client"

import { useEffect, useRef, useState } from "react"
import { BriefcaseBusiness, Users, IndianRupee, ShieldCheck, RefreshCw, Smartphone } from "lucide-react"

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let startTime: number | null = null

          const animate = (currentTime: number) => {
            if (startTime === null) startTime = currentTime
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(eased * target))

            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

interface StatItemProps {
  icon: React.ReactNode
  value: number
  displayPrefix?: string
  suffix: string
  label: string
  labelHi: string
  iconBg: string
}

function StatItem({ icon, value, displayPrefix, suffix, label, labelHi, iconBg }: StatItemProps) {
  const { count, ref } = useCountUp(value)

  const displayValue = value >= 1000 ? count.toLocaleString("en-IN") : count.toString()

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 px-3 py-4 md:px-6">
      <div className={`flex size-12 items-center justify-center rounded-full ${iconBg}`}>
        {icon}
      </div>
      <div className="text-center">
        <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {displayPrefix}{displayValue}{suffix}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{label}</p>
        <p className="text-[10px] text-muted-foreground/70">{labelHi}</p>
      </div>
    </div>
  )
}

export function StatsCounter() {
  return (
    <div className="mx-auto mt-10 w-full max-w-4xl md:mt-14">
      <div className="grid grid-cols-3 divide-x divide-gray-200/60 rounded-2xl border border-gray-200/80 bg-white p-2 shadow-sm">
        <StatItem
          icon={<BriefcaseBusiness className="size-6 text-primary" />}
          iconBg="bg-primary/10"
          value={50000}
          suffix="+"
          label="Active Jobs"
          labelHi="सक्रिय नौकरियां"
        />
        <StatItem
          icon={<Users className="size-6 text-orange-500" />}
          iconBg="bg-orange-500/10"
          value={10}
          suffix=" Lakh+"
          label="Students Helped"
          labelHi="सफल विद्यार्थी"
        />
        <StatItem
          icon={<IndianRupee className="size-6 text-green-500" />}
          iconBg="bg-green-500/10"
          value={100}
          suffix="%"
          label="Free Service"
          labelHi="पूरी तरह मुफ्त"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-green-500" />
          <span>Verified Government Links</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <RefreshCw className="size-3.5 text-primary" />
          <span>Daily Updates</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Smartphone className="size-3.5 text-orange-500" />
          <span>Mobile Friendly</span>
        </div>
      </div>
    </div>
  )
}
