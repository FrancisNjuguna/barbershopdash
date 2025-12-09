"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Eye, Heart, Sparkles, Image as ImageIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { GalleryItem } from "./gallery-management-content"
import { cn } from "@/lib/utils"

interface GalleryGridProps {
  items: GalleryItem[]
  onEdit: (item: GalleryItem) => void
  onDelete: (id: string) => void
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
}

export function GalleryGrid({ items, onEdit, onDelete }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.length === 0 ? (
        <Card className="p-12 text-center col-span-full">
          <p className="text-muted-foreground">No gallery items found. Add your first image!</p>
        </Card>
      ) : (
        items.map((item) => {
          const status = statusConfig[item.status]

          return (
            <Card
              key={item.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-purple-500/[0.02]" />

              <CardContent className="relative z-10 p-0">
                {/* Image */}
                <div className="relative w-full h-48 bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-b border-border/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="w-16 h-16 text-purple-500/30" />
                  </div>
                  {item.featured && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-amber-500 text-white border-0">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1.5 rounded-lg bg-black/50 hover:bg-black/70 transition-colors">
                          <MoreVertical className="w-4 h-4 text-white" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onEdit(item)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Item
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => onDelete(item.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Item
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-base font-bold text-foreground mb-1 line-clamp-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{item.description}</p>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                      {status.label}
                    </Badge>
                    <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                      {item.category}
                    </Badge>
                  </div>

                  {/* Tags */}
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 2).map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[10px] px-1.5 py-0.5 bg-muted/30 text-muted-foreground border-border/30"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {item.tags.length > 2 && (
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0.5 bg-muted/30 text-muted-foreground border-border/30">
                          +{item.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Eye className="w-3.5 h-3.5" />
                      <span className="font-semibold">{item.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Heart className="w-3.5 h-3.5" />
                      <span className="font-semibold">{item.likes}</span>
                    </div>
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
