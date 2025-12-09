"use client"

import { FileText, Plus, Search, Filter, TrendingUp, Eye, Clock, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Blog } from "./blogs-management-content"

interface BlogsHeaderProps {
  blogs: Blog[]
  filter: "all" | "published" | "draft" | "archived"
  setFilter: (filter: "all" | "published" | "draft" | "archived") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onAddClick: () => void
}

export function BlogsHeader({
  blogs,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  onAddClick,
}: BlogsHeaderProps) {
  const stats = {
    total: blogs.length,
    published: blogs.filter((b) => b.status === "published").length,
    draft: blogs.filter((b) => b.status === "draft").length,
    archived: blogs.filter((b) => b.status === "archived").length,
    totalViews: blogs.reduce((sum, b) => sum + b.views, 0),
    totalLikes: blogs.reduce((sum, b) => sum + b.likes, 0),
    totalComments: blogs.reduce((sum, b) => sum + b.comments, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      {/* Premium background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        {/* Top Row */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Blog Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Create, edit, and manage your blog posts</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onAddClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            New Blog Post
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search blogs by title, content, or tags..."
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
              <SelectItem value="all">All Blogs</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Blogs</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
                <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 text-xs">
                  {stats.published} published
                </Badge>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex items-center gap-2">
              <Eye className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Views</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalViews.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Likes</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalLikes}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Comments</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalComments}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
