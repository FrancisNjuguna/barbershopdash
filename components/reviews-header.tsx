"use client"

import { Star, Plus, Search, Filter, TrendingUp, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Review } from "./reviews-management-content"

interface ReviewsHeaderProps {
  reviews: Review[]
  filter: "all" | "published" | "pending" | "rejected"
  setFilter: (filter: "all" | "published" | "pending" | "rejected") => void
  ratingFilter: "all" | "5" | "4" | "3" | "2" | "1"
  setRatingFilter: (filter: "all" | "5" | "4" | "3" | "2" | "1") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onAddClick: () => void
}

export function ReviewsHeader({
  reviews,
  filter,
  setFilter,
  ratingFilter,
  setRatingFilter,
  searchQuery,
  setSearchQuery,
  onAddClick,
}: ReviewsHeaderProps) {
  const stats = {
    total: reviews.length,
    published: reviews.filter((r) => r.status === "published").length,
    pending: reviews.filter((r) => r.status === "pending").length,
    rejected: reviews.filter((r) => r.status === "rejected").length,
    avgRating: reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length || 0,
    totalHelpful: reviews.reduce((sum, r) => sum + r.helpful, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/[0.03] via-transparent to-amber-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-xl shadow-amber-500/30">
              <Star className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Reviews Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage customer reviews and testimonials</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onAddClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add Review
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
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
              <SelectItem value="all">All Reviews</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Select value={ratingFilter} onValueChange={(value: any) => setRatingFilter(value)}>
            <SelectTrigger className="w-[150px]">
              <Star className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              <SelectItem value="5">5 Stars</SelectItem>
              <SelectItem value="4">4 Stars</SelectItem>
              <SelectItem value="3">3 Stars</SelectItem>
              <SelectItem value="2">2 Stars</SelectItem>
              <SelectItem value="1">1 Star</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Reviews</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg Rating</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.avgRating.toFixed(1)}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Helpful Votes</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalHelpful}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Published</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.published}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </div>
  )
}
