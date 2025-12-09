"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Star, ThumbsUp, CheckCircle2, XCircle, Clock } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Review } from "./reviews-management-content"
import { cn } from "@/lib/utils"

interface ReviewsListProps {
  reviews: Review[]
  onEdit: (review: Review) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  published: {
    label: "Published",
    icon: CheckCircle2,
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    className: "bg-red-500/15 text-red-500 border-red-500/30",
  },
}

export function ReviewsList({ reviews, onEdit, onDelete }: ReviewsListProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          "w-4 h-4",
          i < rating ? "text-amber-500 fill-amber-500" : "text-muted-foreground"
        )}
      />
    ))
  }

  return (
    <div className="space-y-3">
      {reviews.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No reviews found. Create your first review!</p>
        </Card>
      ) : (
        reviews.map((review) => {
          const status = statusConfig[review.status]
          const StatusIcon = status.icon

          return (
            <Card
              key={review.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-amber-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-foreground">{review.title}</h3>
                          {review.verified && (
                            <Badge variant="outline" className="bg-blue-500/15 text-blue-500 border-blue-500/30 text-xs">
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          {renderStars(review.rating)}
                          <span className="text-sm text-muted-foreground">by {review.clientName}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{review.comment}</p>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(review)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Review
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(review.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Review
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {review.barberName}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {review.service}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <ThumbsUp className="w-4 h-4 text-emerald-500" />
                        <span className="font-semibold">{review.helpful}</span>
                        <span className="text-xs">helpful</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
