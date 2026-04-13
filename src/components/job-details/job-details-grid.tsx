"use client"

import React from "react"

export function JobDetailsGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:items-start">
      {children}
    </div>
  )
}
