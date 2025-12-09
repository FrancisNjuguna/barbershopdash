"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, TrendingUp, Award, Trophy } from "lucide-react"

const barbers = [
  { name: "Marcus Reed", clients: 12, rating: 4.9, revenue: "$540", trend: "+15%", isTop: true },
  { name: "James Wilson", clients: 10, rating: 4.8, revenue: "$450", trend: "+8%", isTop: false },
  { name: "Andre Thomas", clients: 8, rating: 4.7, revenue: "$360", trend: "+12%", isTop: false },
]

export function BarberPerformance() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 pb-3 pt-5 px-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <div>
            <CardTitle className="text-base font-bold tracking-tight">Barber Performance</CardTitle>
            <p className="text-[11px] text-muted-foreground">Today's stats</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5 space-y-2">
        {barbers.map((barber, index) => (
          <div key={index} className="space-y-2">
            <div
              className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                barber.isTop
                  ? "bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/20"
                  : "bg-muted/30 hover:bg-muted/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                      barber.isTop
                        ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                        : "bg-gradient-to-br from-foreground/10 to-foreground/5"
                    }`}
                  >
                    {barber.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  {barber.isTop && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                      <Award className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold">{barber.name}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{barber.clients} clients</span>
                    <span className="text-emerald-500">•</span>
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                      {barber.rating}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{barber.revenue}</p>
                <p className="text-xs text-emerald-500 flex items-center gap-0.5 justify-end font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  {barber.trend}
                </p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
