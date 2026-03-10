'use client'

import Link from "next/link"
import {
  Building2,
  TrainFront,
  Landmark,
  Shield,
  UserRoundCheck,
  MapPin,
} from "lucide-react"

const categories = [
  {
    id: "ssc",
    icon: Building2,
    nameHi: "एसएससी",
    nameEn: "SSC Jobs",
    color: "text-blue-600",
    bg: "bg-blue-50",
    hoverBorder: "hover:border-blue-200",
  },
  {
    id: "railway",
    icon: TrainFront,
    nameHi: "रेलवे",
    nameEn: "Railway",
    color: "text-orange-600",
    bg: "bg-orange-50",
    hoverBorder: "hover:border-orange-200",
  },
  {
    id: "banking",
    icon: Landmark,
    nameHi: "बैंकिंग",
    nameEn: "Banking",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    hoverBorder: "hover:border-indigo-200",
  },
  {
    id: "defence",
    icon: Shield,
    nameHi: "रक्षा",
    nameEn: "Defence",
    color: "text-green-600",
    bg: "bg-green-50",
    hoverBorder: "hover:border-green-200",
  },
  {
    id: "police",
    icon: UserRoundCheck,
    nameHi: "पुलिस",
    nameEn: "Police",
    color: "text-red-600",
    bg: "bg-red-50",
    hoverBorder: "hover:border-red-200",
  },
  {
    id: "state-govt",
    icon: MapPin,
    nameHi: "राज्य सरकार",
    nameEn: "State Govt",
    color: "text-teal-600",
    bg: "bg-teal-50",
    hoverBorder: "hover:border-teal-200",
  },
]

export function CategoryGrid() {
  return (
    <section className="bg-gray-50/70 py-14 md:py-20" aria-labelledby="category-heading">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h2
            id="category-heading"
            className="text-3xl font-extrabold text-slate-900 sm:text-4xl"
          >
            श्रेणी के अनुसार खोजें
          </h2>
          <p className="mt-2 text-base text-slate-500 md:text-lg">
            Browse by Category
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className={`group flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${cat.hoverBorder}`}
              >
                <div
                  className={`flex size-16 items-center justify-center rounded-2xl ${cat.bg} transition-transform duration-200 group-hover:scale-110`}
                >
                  <Icon className={`size-8 ${cat.color}`} />
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-slate-900">{cat.nameHi}</p>
                  <p className="text-xs font-medium text-slate-500">{cat.nameEn}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
