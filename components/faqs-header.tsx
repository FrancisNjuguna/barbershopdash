"use client"

import { HelpCircle, Plus, Search, Filter, Eye, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { FAQ } from "./faqs-management-content"

interface FAQsHeaderProps {
  faqs: FAQ[]
  filter: "all" | "published" | "draft"
  setFilter: (filter: "all" | "published" | "draft") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onAddClick: () => void
}

export function FAQsHeader({
  faqs,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  onAddClick,
}: FAQsHeaderProps) {
  const stats = {
    total: faqs.length,
    published: faqs.filter((f) => f.status === "published").length,
    draft: faqs.filter((f) => f.status === "draft").length,
    totalViews: faqs.reduce((sum, f) => sum + f.views, 0),
    totalHelpful: faqs.reduce((sum, f) => sum + f.helpful, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/[0.03] via-transparent to-blue-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center shadow-xl shadow-blue-500/30">
              <HelpCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">FAQ Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage frequently asked questions</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onAddClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            New FAQ
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search FAQs..."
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
              <SelectItem value="all">All FAQs</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total FAQs</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Views</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalViews.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Helpful Votes</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalHelpful}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Published</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.published}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
    </div>
  )
}
