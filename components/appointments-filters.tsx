"use client"

import { Search, Filter, ChevronDown, CalendarDays, LayoutGrid, List, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const barbers = [
  { id: 1, name: "Marcus", avatar: "M", color: "from-emerald-400 to-emerald-600" },
  { id: 2, name: "Diego", avatar: "D", color: "from-gray-400 to-gray-600" },
  { id: 3, name: "Chris", avatar: "C", color: "from-emerald-500 to-emerald-700" },
  { id: 4, name: "Tyler", avatar: "T", color: "from-gray-500 to-gray-700" },
]

const services = ["All Services", "Haircut", "Beard Trim", "Hot Towel Shave", "Full Package"]

interface AppointmentsFiltersProps {
  viewMode: "week" | "day" | "month"
  setViewMode: (mode: "week" | "day" | "month") => void
}

export function AppointmentsFilters({ viewMode, setViewMode }: AppointmentsFiltersProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-r from-card via-card to-card/90 backdrop-blur-xl shadow-lg shadow-black/5">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.02] to-transparent" />

      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Search and Filters */}
          <div className="flex items-center gap-3 flex-1">
            {/* Search */}
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search appointments, clients..."
                className="h-9 pl-9 pr-3 text-sm bg-muted/50 border-border/50 focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
              />
            </div>

            {/* Barber Filter */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50 border border-border/30">
              <span className="px-2 text-xs font-medium text-muted-foreground">Barbers:</span>
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  className="relative w-7 h-7 rounded-lg overflow-hidden hover:scale-110 transition-transform"
                  title={barber.name}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${barber.color}`} />
                  <span className="relative z-10 text-[10px] font-bold text-white">{barber.avatar}</span>
                </button>
              ))}
              <button className="w-7 h-7 rounded-lg border border-dashed border-border/50 flex items-center justify-center hover:bg-muted/80 transition-colors">
                <span className="text-xs text-muted-foreground">+</span>
              </button>
            </div>

            {/* Service Filter */}
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs border-border/50 bg-muted/30 hover:bg-muted/60"
            >
              <Filter className="w-3.5 h-3.5 mr-1.5" />
              All Services
              <ChevronDown className="w-3 h-3 ml-1.5" />
            </Button>

            {/* Status Filter */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50 border border-border/30">
              {["All", "Confirmed", "Pending", "Completed"].map((status) => (
                <button
                  key={status}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    status === "All"
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Right: View Mode */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50 border border-border/30">
              <button
                onClick={() => setViewMode("day")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "day"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("week")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "week"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("month")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "month"
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}
              >
                <CalendarDays className="w-4 h-4" />
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs border-border/50 bg-muted/30 hover:bg-muted/60"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Active Filters Tags */}
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-600">
              Today
              <X className="w-3 h-3 cursor-pointer hover:text-emerald-800" />
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-muted/80 border border-border/30 text-xs font-medium text-foreground/70">
              All Barbers
              <X className="w-3 h-3 cursor-pointer hover:text-foreground" />
            </span>
          </div>
          <button className="text-xs text-muted-foreground hover:text-foreground ml-auto">Clear all filters</button>
        </div>
      </div>
    </div>
  )
}
