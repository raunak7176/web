"use client"

import { useState } from "react"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, BriefcaseBusiness, Bell, Search, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Home", labelHi: "होम", href: "/" },
  { label: "Latest Jobs", labelHi: "नौकरियां", href: "/jobs" },
  { label: "Admit Card", labelHi: "प्रवेश पत्र", href: "/admit-cards" },
  { label: "Results", labelHi: "रिजल्ट", href: "/results" },
  { label: "Syllabus", labelHi: "सिलेबस", href: "/syllabus" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-lg">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="True Jobs India - Home">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <Home className="size-6 text-primary-foreground" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              TrueJobs
            </span>
            <span className="block text-[10px] font-semibold tracking-widest text-primary/80 -mt-1">
              INDIA
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-2 lg:flex" role="menubar">
          {navLinks.map((link) => (
            <li key={link.label} role="none">
              <Link
                href={link.href}
                role="menuitem"
                className={cn(
                    "rounded-md px-3 py-2 text-sm font-bold transition-colors",
                    pathname === link.href ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground hover:text-primary"
            asChild
          >
            <Link href="/notifications">
              <Bell className="size-5" />
              <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-red-500" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="font-bold">
            <Link href="/contact">
              Contact Us
            </Link>
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 text-foreground lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 pb-4 pt-2 lg:hidden" role="dialog">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label} role="none">
                <Link
                  href={link.href}
                  role="menuitem"
                  className="flex items-center justify-between rounded-md px-3 py-3 text-base font-bold text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="text-sm text-muted-foreground/70">{link.labelHi}</span>
                </Link>
              </li>
            ))}
             <li role="none">
                 <Button asChild variant="outline" className="w-full mt-4 font-bold">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                        Contact Us
                    </Link>
                </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
