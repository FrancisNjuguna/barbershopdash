"use client"

import { TrendingUp, TrendingDown, Users, CreditCard, Calendar, Award } from "lucide-react"

const stats = [
  { label: "Active Subscribers", value: "847", change: "+89", trend: "up", icon: Users },
  { label: "Monthly Revenue", value: "$24,531", change: "+$2,184", trend: "up", icon: CreditCard },
  { label: "Avg Membership Length", value: "18 mo", change: "+2 mo", trend: "up", icon: Calendar },
  { label: "Churn Rate", value: "6%", change: "-2%", trend: "down", icon: Award },
]

export function MembersStats() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown

        return (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                  <Icon className="w-4 h-4 text-emerald-600" />
                </div>
                <div
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    stat.trend === "up" ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  <TrendIcon className="w-3 h-3" />
                  <span>{stat.change}</span>
                </div>
              </div>
              <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
          </div>
        )
      })}
    </div>
  )
}
