"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Target, Users, Calendar, DollarSign, TrendingDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import type { CustomerSegment } from "./customer-segments-content"
import { useRouter } from "next/navigation"

interface SegmentsListProps {
  segments: CustomerSegment[]
  onEdit: (segment: CustomerSegment) => void
  onDelete: (id: string) => void
}

export function SegmentsList({ segments, onEdit, onDelete }: SegmentsListProps) {
  const router = useRouter()

  const getCriteriaText = (criteria: CustomerSegment["criteria"]) => {
    const parts: string[] = []
    if (criteria.lastVisit) parts.push(`Last visit: ${criteria.lastVisit}+ days ago`)
    if (criteria.totalSpent) parts.push(`Total spent: $${criteria.totalSpent}+`)
    if (criteria.visitCount) parts.push(`Visits: ${criteria.visitCount}+`)
    if (criteria.membership) parts.push(`Membership: ${criteria.membership}`)
    return parts.join(" • ")
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {segments.length === 0 ? (
        <Card className="p-12 text-center col-span-full">
          <p className="text-muted-foreground">No segments found. Create your first segment!</p>
        </Card>
      ) : (
        segments.map((segment) => (
          <Card
            key={segment.id}
            className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-purple-500/[0.02]" />

            <CardContent className="relative z-10 p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
                    <Target className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{segment.name}</h3>
                    <p className="text-xs text-muted-foreground">{segment.description}</p>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onEdit(segment)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Segment
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(segment.id)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Segment
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">Customers</span>
                  <Badge variant="outline" className="bg-purple-500/15 text-purple-500 border-purple-500/30 text-xs font-bold">
                    {segment.customerCount}
                  </Badge>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted/30 border border-border/20 mb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-1">Criteria</p>
                <p className="text-xs text-foreground">{getCriteriaText(segment.criteria)}</p>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => router.push(`/marketing/email?segment=${segment.name}`)}
              >
                Create Campaign
              </Button>
            </CardContent>

            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
          </Card>
        ))
      )}
    </div>
  )
}
