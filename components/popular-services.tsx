"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Scissors } from "lucide-react"

const services = [
  { name: "Fade + Beard", count: 48, revenue: "$2,160", percentage: 35 },
  { name: "Classic Cut", count: 36, revenue: "$1,260", percentage: 26 },
  { name: "Buzz Cut", count: 28, revenue: "$700", percentage: 20 },
  { name: "Fade + Design", count: 18, revenue: "$990", percentage: 13 },
  { name: "Kids Cut", count: 12, revenue: "$240", percentage: 6 },
]

export function PopularServices() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 pb-3 pt-5 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
              <Scissors className="w-4 h-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-base font-bold tracking-tight">Popular Services</CardTitle>
              <p className="text-[11px] text-muted-foreground">This week</p>
            </div>
          </div>
          <TrendingUp className="w-4 h-4 text-emerald-500" />
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5 space-y-3">
        {services.map((service, index) => (
          <div key={index} className="space-y-2 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{service.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{service.count} bookings</span>
                <span className="text-sm font-bold text-emerald-500">{service.revenue}</span>
              </div>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-700 shadow-sm shadow-emerald-500/30"
                style={{ width: `${service.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
