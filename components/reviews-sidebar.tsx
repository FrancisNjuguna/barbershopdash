"use client"

import { Star, BarChart3, MessageSquare, Award } from "lucide-react"

const ratingBreakdown = [
  { stars: 5, count: 892, percentage: 72 },
  { stars: 4, count: 294, percentage: 24 },
  { stars: 3, count: 38, percentage: 3 },
  { stars: 2, count: 15, percentage: 1 },
  { stars: 1, count: 8, percentage: 0 },
]

const topBarbers = [
  { name: "Marcus", rating: 4.95, reviews: 412, avatar: "MJ" },
  { name: "Derek", rating: 4.88, reviews: 356, avatar: "DW" },
  { name: "Andre", rating: 4.82, reviews: 298, avatar: "AK" },
]

const recentKeywords = [
  { word: "Professional", count: 156 },
  { word: "Skilled", count: 142 },
  { word: "Friendly", count: 128 },
  { word: "Clean", count: 98 },
  { word: "Fast", count: 87 },
]

export function ReviewsSidebar() {
  return (
    <div className="space-y-5">
      {/* Rating Breakdown */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-600/10">
                <BarChart3 className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Rating Breakdown</h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {ratingBreakdown.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-xs font-medium text-foreground">{item.stars}</span>
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                </div>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-12 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
      </div>

      {/* Top Rated Barbers */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Award className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Top Rated Barbers</h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {topBarbers.map((barber, idx) => (
              <div
                key={barber.name}
                className="flex items-center gap-3 p-2 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {barber.avatar}
                  </div>
                  {idx === 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[9px] text-white">
                      🏆
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{barber.name}</p>
                  <p className="text-xs text-muted-foreground">{barber.reviews} reviews</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-foreground">{barber.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Popular Keywords */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Top Keywords</h3>
            </div>
          </div>

          <div className="p-4">
            <div className="flex flex-wrap gap-2">
              {recentKeywords.map((keyword) => (
                <span
                  key={keyword.word}
                  className="px-3 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-600 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  {keyword.word} ({keyword.count})
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>
    </div>
  )
}
