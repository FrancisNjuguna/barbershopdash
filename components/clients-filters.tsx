"use client"

import { Search, SlidersHorizontal, Grid3X3, List, X, Crown, Users, UserCheck, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const statusFilters = [
  { id: "all", label: "All Clients", count: 2847, icon: Users },
  { id: "vip", label: "VIP Members", count: 156, icon: Crown },
  { id: "active", label: "Active", count: 1892, icon: UserCheck },
  { id: "inactive", label: "Inactive", count: 799, icon: Clock },
]

const sortOptions = [
  { id: "recent", label: "Recently Visited" },
  { id: "name", label: "Name A-Z" },
  { id: "spent", label: "Total Spent" },
  { id: "visits", label: "Visit Count" },
]

interface ClientsFiltersProps {
  viewMode: "grid" | "list"
  setViewMode: (mode: "grid" | "list") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export function ClientsFilters({ viewMode, setViewMode, searchQuery, setSearchQuery }: ClientsFiltersProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.02] to-transparent" />

      <div className="relative z-10 p-4">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search clients by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-lg border border-border/50 bg-background/50 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-muted transition-colors"
              >
                <X className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50 border border-border/30">
            {statusFilters.map((filter) => (
              <button
                key={filter.id}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                  filter.id === "all"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/80",
                )}
              >
                <filter.icon className="w-3 h-3" />
                {filter.label}
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px]",
                    filter.id === "all" ? "bg-white/20 text-white" : "bg-muted text-muted-foreground",
                  )}
                >
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Sort & View Controls */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50 border border-border/30">
              <select className="h-7 px-2 rounded-md bg-transparent text-xs font-medium text-muted-foreground focus:outline-none cursor-pointer">
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-border/50 bg-transparent">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5" />
              Filters
            </Button>

            <div className="flex items-center p-1 rounded-lg bg-muted/50 border border-border/30">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-1.5 rounded-md transition-all",
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-1.5 rounded-md transition-all",
                  viewMode === "list"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
