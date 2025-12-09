"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Calendar,
  User,
  Tag,
  TrendingUp,
  Heart,
  MessageSquare,
  ExternalLink,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Blog } from "./blogs-management-content"
import { cn } from "@/lib/utils"

interface BlogsListProps {
  blogs: Blog[]
  onEdit: (blog: Blog) => void
  onDelete: (id: string) => void
  onViewAnalytics: (blog: Blog) => void
}

const statusConfig = {
  published: {
    label: "Published",
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  draft: {
    label: "Draft",
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
  archived: {
    label: "Archived",
    className: "bg-muted/50 text-muted-foreground border-border/50",
  },
}

export function BlogsList({ blogs, onEdit, onDelete, onViewAnalytics }: BlogsListProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not published"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <div className="space-y-3">
      {blogs.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No blogs found. Create your first blog post!</p>
        </Card>
      ) : (
        blogs.map((blog) => {
          const status = statusConfig[blog.status]

          return (
            <Card
              key={blog.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300"
            >
              {/* Premium background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start gap-4">
                  {/* Featured Image */}
                  <div className="w-32 h-24 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/10 flex items-center justify-center flex-shrink-0">
                    <Eye className="w-8 h-8 text-emerald-500/50" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-foreground mb-1">{blog.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{blog.excerpt}</p>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(blog)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Blog
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onViewAnalytics(blog)}>
                            <BarChart3 className="w-4 h-4 mr-2" />
                            View Analytics
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View on Site
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(blog.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Blog
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        {status.label}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <User className="w-3.5 h-3.5" />
                        {blog.author}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(blog.publishedAt || blog.createdAt)}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Tag className="w-3.5 h-3.5" />
                        {blog.category}
                      </div>
                    </div>

                    {/* Tags */}
                    {blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {blog.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-[10px] px-1.5 py-0.5 bg-muted/30 text-muted-foreground border-border/30"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Stats */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Eye className="w-4 h-4" />
                        <span className="font-semibold">{blog.views.toLocaleString()}</span>
                        <span className="text-xs">views</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Heart className="w-4 h-4" />
                        <span className="font-semibold">{blog.likes}</span>
                        <span className="text-xs">likes</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-semibold">{blog.comments}</span>
                        <span className="text-xs">comments</span>
                      </div>
                      <button
                        onClick={() => onViewAnalytics(blog)}
                        className="ml-auto px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors"
                      >
                        <BarChart3 className="w-3.5 h-3.5 inline mr-1.5" />
                        Analytics
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
