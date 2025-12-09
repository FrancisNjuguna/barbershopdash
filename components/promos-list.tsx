"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Tag, Calendar, Users, DollarSign, TrendingUp, Copy } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Promo } from "./promos-content"
import { cn } from "@/lib/utils"

interface PromosListProps {
  promos: Promo[]
  onEdit: (promo: Promo) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  draft: { label: "Draft", className: "bg-muted/50 text-muted-foreground border-border/50" },
  active: { label: "Active", className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30" },
  expired: { label: "Expired", className: "bg-red-500/15 text-red-500 border-red-500/30" },
  paused: { label: "Paused", className: "bg-amber-500/15 text-amber-500 border-amber-500/30" },
}

const typeConfig = {
  percentage: "Off",
  fixed: "Discount",
  buy_x_get_y: "BOGO",
}

export function PromosList({ promos, onEdit, onDelete }: PromosListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  const formatDiscount = (promo: Promo) => {
    if (promo.type === "percentage") {
      return `${promo.value}% Off`
    } else if (promo.type === "fixed") {
      return `$${promo.value} Off`
    } else {
      return "Buy X Get Y"
    }
  }

  return (
    <div className="space-y-3">
      {promos.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No promotions found. Create your first promo!</p>
        </Card>
      ) : (
        promos.map((promo) => {
          const status = statusConfig[promo.status]
          const usagePercentage = promo.usageLimit ? (promo.usageCount / promo.usageLimit) * 100 : 0

          return (
            <Card
              key={promo.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-amber-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center">
                            <Tag className="w-6 h-6 text-amber-500" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-foreground mb-1">{promo.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge className="bg-amber-500 text-white border-0 text-xs font-bold px-2 py-1">
                                {promo.code}
                              </Badge>
                              <button
                                onClick={() => navigator.clipboard.writeText(promo.code)}
                                className="p-1 rounded hover:bg-muted transition-colors"
                                title="Copy code"
                              >
                                <Copy className="w-3 h-3 text-muted-foreground" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{promo.description}</p>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(promo)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Promo
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(promo.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Promo
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {formatDiscount(promo)}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {promo.targetSegment}
                      </Badge>
                    </div>

                    {/* Discount Details */}
                    <div className="grid grid-cols-3 gap-3 mb-3 p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Discount</p>
                        <p className="text-sm font-bold text-emerald-500">{formatDiscount(promo)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Valid Until</p>
                        <p className="text-sm font-semibold text-foreground">{formatDate(promo.endDate)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Usage</p>
                        <p className="text-sm font-bold text-foreground">
                          {promo.usageCount} / {promo.usageLimit || "∞"}
                        </p>
                      </div>
                    </div>

                    {/* Usage Progress */}
                    {promo.usageLimit && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Usage Progress</span>
                          <span className="text-xs font-semibold text-foreground">{usagePercentage.toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full transition-all",
                              usagePercentage > 80 ? "bg-red-500" : usagePercentage > 50 ? "bg-amber-500" : "bg-emerald-500"
                            )}
                            style={{ width: `${Math.min(100, usagePercentage)}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Performance */}
                    <div className="grid grid-cols-3 gap-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Revenue</p>
                        <p className="text-sm font-bold text-emerald-500">${promo.revenue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Conversion</p>
                        <p className="text-sm font-bold text-emerald-500">{promo.conversionRate.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Date Range</p>
                        <p className="text-sm font-semibold text-foreground">
                          {formatDate(promo.startDate)} - {formatDate(promo.endDate)}
                        </p>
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
