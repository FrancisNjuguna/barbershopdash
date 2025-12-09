"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, ThumbsUp, MessageSquare, TrendingUp, Quote } from "lucide-react"

const reviews = [
  {
    client: "Michael J.",
    rating: 5,
    text: "Best fade I've ever had! Marcus really knows his craft. Will definitely be back.",
    time: "2h ago",
    helpful: 3,
    barber: "Marcus",
  },
  {
    client: "David W.",
    rating: 5,
    text: "Clean shop, professional service. The attention to detail is amazing!",
    time: "5h ago",
    helpful: 1,
    barber: "James",
  },
  {
    client: "Chris B.",
    rating: 4,
    text: "Great experience overall. The beard trim was perfect, highly recommend.",
    time: "Yesterday",
    helpful: 0,
    barber: "Andre",
  },
  {
    client: "Tyler S.",
    rating: 5,
    text: "Top notch service every single time. These guys are the real deal!",
    time: "Yesterday",
    helpful: 5,
    barber: "Marcus",
  },
]

export function RecentReviews() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 pb-3 pt-5 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
              <Quote className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="text-base font-bold tracking-tight">Recent Reviews</CardTitle>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
              <span className="text-sm font-bold text-emerald-500">4.9</span>
              <span className="text-xs text-muted-foreground">(2,847 reviews)</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-bold">
              <TrendingUp className="w-4 h-4" />
              +24 this week
            </div>
            <button className="text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors">
              View All →
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5">
        <div className="grid grid-cols-4 gap-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all group/review border border-transparent hover:border-emerald-500/20"
            >
              {/* Quote decoration */}
              <div className="absolute top-3 right-3 text-emerald-500/10">
                <Quote className="w-8 h-8" />
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-emerald-500/20">
                    {review.client.split(" ")[0][0]}
                    {review.client.split(" ")[1]?.[0] || ""}
                  </div>
                  <div>
                    <span className="text-sm font-semibold block">{review.client}</span>
                    <span className="text-[10px] text-muted-foreground">with {review.barber}</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">"{review.text}"</p>
              <div className="flex items-center justify-between pt-2 border-t border-border/30">
                <p className="text-[10px] text-muted-foreground/60">{review.time}</p>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-emerald-500 transition-colors">
                    <ThumbsUp className="w-3 h-3" />
                    {review.helpful > 0 && review.helpful}
                  </button>
                  <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-emerald-500 transition-colors">
                    <MessageSquare className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
