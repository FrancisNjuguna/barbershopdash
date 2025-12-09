"use client"

import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Scissors, Star, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const metrics = [
  {
    label: "Customer Retention",
    value: "84.2%",
    change: "+3.8%",
    positive: true,
    icon: Users,
    color: "emerald",
    description: "Returning clients rate",
    sparkline: [40, 55, 45, 60, 52, 70, 65, 80, 75, 84],
  },
  {
    label: "Booking Rate",
    value: "92.5%",
    change: "+6.2%",
    positive: true,
    icon: Calendar,
    color: "blue",
    description: "Slot utilization",
    sparkline: [60, 65, 72, 78, 80, 85, 88, 90, 91, 92],
  },
  {
    label: "Revenue per Client",
    value: "$78.40",
    change: "+12.4%",
    positive: true,
    icon: DollarSign,
    color: "purple",
    description: "Average transaction value",
    sparkline: [45, 50, 55, 48, 60, 65, 68, 72, 75, 78],
  },
  {
    label: "Service Efficiency",
    value: "96.8%",
    change: "+2.1%",
    positive: true,
    icon: Clock,
    color: "orange",
    description: "On-time completion rate",
    sparkline: [88, 90, 89, 92, 91, 94, 93, 95, 96, 97],
  },
  {
    label: "Top Service",
    value: "Fade Cut",
    change: "324 bookings",
    positive: true,
    icon: Scissors,
    color: "pink",
    description: "Most requested this month",
    sparkline: [200, 220, 240, 260, 280, 290, 300, 310, 318, 324],
  },
  {
    label: "Avg Rating",
    value: "4.92",
    change: "+0.08",
    positive: true,
    icon: Star,
    color: "yellow",
    description: "Customer satisfaction",
    sparkline: [4.7, 4.75, 4.8, 4.82, 4.85, 4.87, 4.88, 4.9, 4.91, 4.92],
  },
]

const colorMap: Record<string, { bg: string; text: string; gradient: string }> = {
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600", gradient: "from-emerald-400 to-emerald-600" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-600", gradient: "from-blue-400 to-blue-600" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-600", gradient: "from-purple-400 to-purple-600" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-600", gradient: "from-orange-400 to-orange-600" },
  pink: { bg: "bg-pink-500/10", text: "text-pink-600", gradient: "from-pink-400 to-pink-600" },
  yellow: { bg: "bg-yellow-500/10", text: "text-yellow-600", gradient: "from-yellow-400 to-yellow-600" },
}

export function AnalyticsOverview() {
  return (
    <div className="grid grid-cols-6 gap-4">
      {metrics.map((metric) => {
        const colors = colorMap[metric.color]
        const maxValue = Math.max(...metric.sparkline)
        const minValue = Math.min(...metric.sparkline)
        const range = maxValue - minValue

        return (
          <div
            key={metric.label}
            className="group relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                backgroundSize: "16px 16px",
              }}
            />

            <div className="relative z-10 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className={cn("p-2 rounded-xl", colors.bg)}>
                  <metric.icon className={cn("w-4 h-4", colors.text)} />
                </div>
                <div
                  className={cn(
                    "flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                    metric.positive ? "text-emerald-600 bg-emerald-500/10" : "text-red-600 bg-red-500/10",
                  )}
                >
                  {metric.positive ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {metric.change}
                </div>
              </div>

              <div className="mb-2">
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
                  {metric.label}
                </p>
                <p className="text-xl font-bold text-foreground tracking-tight">{metric.value}</p>
                <p className="text-[10px] text-muted-foreground">{metric.description}</p>
              </div>

              {/* Mini Sparkline */}
              <div className="h-8 flex items-end gap-0.5">
                {metric.sparkline.map((value, i) => {
                  const height = range > 0 ? ((value - minValue) / range) * 100 : 50
                  return (
                    <div
                      key={i}
                      className={cn(
                        "flex-1 rounded-t-sm transition-all duration-300",
                        i === metric.sparkline.length - 1
                          ? `bg-gradient-to-t ${colors.gradient}`
                          : "bg-muted-foreground/20 group-hover:bg-muted-foreground/30",
                      )}
                      style={{ height: `${Math.max(height, 10)}%` }}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
