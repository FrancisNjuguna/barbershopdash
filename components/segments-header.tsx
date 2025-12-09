"use client"

import { Target, Plus, Search, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { CustomerSegment } from "./customer-segments-content"

interface SegmentsHeaderProps {
  segments: CustomerSegment[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  onCreateClick: () => void
}

export function SegmentsHeader({
  segments,
  searchQuery,
  setSearchQuery,
  onCreateClick,
}: SegmentsHeaderProps) {
  const stats = {
    total: segments.length,
    totalCustomers: segments.reduce((sum, s) => sum + s.customerCount, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.03] via-transparent to-purple-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
              <Target className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Customer Segments</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Create and manage customer segments for targeted campaigns</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onCreateClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Create Segment
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search segments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Segments</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Customers</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalCustomers.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. per Segment</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">
                  {Math.round(stats.totalCustomers / stats.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </div>
  )
}
