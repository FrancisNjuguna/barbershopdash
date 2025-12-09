"use client"

import { Scissors, Star, Sparkles, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", label: "All Services", icon: Scissors, count: 28 },
  { id: "haircuts", label: "Haircuts", icon: Scissors, count: 12 },
  { id: "styling", label: "Styling", icon: Sparkles, count: 8 },
  { id: "grooming", label: "Grooming", icon: Star, count: 8 },
]

interface ServicesFiltersProps {
  categoryFilter: string
  onCategoryChange: (category: string) => void
}

export function ServicesFilters({ categoryFilter, onCategoryChange }: ServicesFiltersProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-sm p-4">
      <div className="relative z-10 flex items-center justify-between">
        {/* Category Filters */}
        <div className="flex items-center gap-2">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = categoryFilter === category.id

            return (
              <Button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                variant={isActive ? "default" : "outline"}
                size="sm"
                className={`h-9 px-3 text-xs ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25"
                    : "border-border/50 bg-card/50 hover:bg-muted/80"
                }`}
              >
                <Icon className="w-3.5 h-3.5 mr-1.5" />
                {category.label}
                <span
                  className={`ml-1.5 px-1.5 py-0.5 text-[10px] rounded-full ${isActive ? "bg-white/20" : "bg-muted"}`}
                >
                  {category.count}
                </span>
              </Button>
            )
          })}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search services..."
              className="h-9 pl-9 pr-4 text-xs border border-border/50 bg-card/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
