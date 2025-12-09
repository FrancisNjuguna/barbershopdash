"use client"

import { Tag, Plus, Search, Filter, DollarSign, TrendingUp, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Promo } from "./promos-content"

interface PromosHeaderProps {
  promos: Promo[]
  filter: "all" | "active" | "expired" | "draft" | "paused"
  setFilter: (filter: "all" | "active" | "expired" | "draft" | "paused") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onCreateClick: () => void
}

export function PromosHeader({
  promos,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  onCreateClick,
}: PromosHeaderProps) {
  const stats = {
    total: promos.length,
    active: promos.filter((p) => p.status === "active").length,
    totalRevenue: promos.reduce((sum, p) => sum + p.revenue, 0),
    totalUsage: promos.reduce((sum, p) => sum + p.usageCount, 0),
    avgConversionRate: promos.length > 0
      ? promos.reduce((sum, p) => sum + p.conversionRate, 0) / promos.length
      : 0,
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/[0.03] via-transparent to-amber-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-xl shadow-amber-500/30">
              <Tag className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Promotions & Discounts</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Create and manage special offers and discounts</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onCreateClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Create Promo
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search promos by name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Promos</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Promos</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Active Promos</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.active}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Revenue</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. Conversion</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.avgConversionRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </div>
  )
}
