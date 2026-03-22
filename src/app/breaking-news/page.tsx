import { BreakingNewsPage } from "@/components/breaking-news/breaking-news-page"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Breaking News - ब्रेकिंग न्यूज | True Jobs India",
  description:
    "Latest breaking news on government jobs, exam results, admit cards, and notifications. Get real-time updates on SSC, Railway, Banking, and more.",
}

export default function Page() {
  return <BreakingNewsPage />
}
