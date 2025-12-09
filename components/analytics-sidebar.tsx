"use client"

import { TrendingUp, Users, Star, Award, Target, ArrowUpRight, Crown } from "lucide-react"
import { cn } from "@/lib/utils"

const topBarbers = [
  { name: "Marcus Johnson", role: "Senior Barber", clients: 156, rating: 4.98, revenue: "$12,480", avatar: "MJ" },
  { name: "David Chen", role: "Master Barber", clients: 142, rating: 4.95, revenue: "$11,360", avatar: "DC" },
  { name: "James Wilson", role: "Barber", clients: 128, rating: 4.92, revenue: "$10,240", avatar: "JW" },
]

const insights = [
  {
    title: "Peak Performance Day",
    value: "Saturday",
    detail: "285 clients served",
    icon: Award,
    trend: "+18% vs avg",
    positive: true,
  },
  {
    title: "Fastest Growing Service",
    value: "Beard Design",
    detail: "+42% this month",
    icon: TrendingUp,
    trend: "Hot trend",
    positive: true,
  },
  {
    title: "VIP Client Growth",
    value: "+24 members",
    detail: "This quarter",
    icon: Crown,
    trend: "+12% growth",
    positive: true,
  },
]

const goals = [
  { label: "Monthly Revenue", current: 48294, target: 55000, unit: "$" },
  { label: "New Clients", current: 186, target: 200, unit: "" },
  { label: "5-Star Reviews", current: 89, target: 100, unit: "" },
]

export function AnalyticsSidebar() {
  return (
    <div className="space-y-5">
      {/* Top Performers */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "16px 16px",
          }}
        />
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Users className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Top Performers</h3>
                <p className="text-[10px] text-muted-foreground">This month</p>
              </div>
            </div>
            <button className="text-[10px] text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-0.5">
              View All <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {topBarbers.map((barber, idx) => (
              <div
                key={barber.name}
                className="group relative overflow-hidden rounded-lg border border-border/30 bg-gradient-to-br from-white/50 to-white/30 p-3 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold",
                        idx === 0
                          ? "bg-gradient-to-br from-yellow-400 to-yellow-600"
                          : idx === 1
                            ? "bg-gradient-to-br from-gray-300 to-gray-500"
                            : "bg-gradient-to-br from-orange-400 to-orange-600",
                      )}
                    >
                      {barber.avatar}
                    </div>
                    <div
                      className={cn(
                        "absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white",
                        idx === 0 ? "bg-yellow-500" : idx === 1 ? "bg-gray-400" : "bg-orange-500",
                      )}
                    >
                      #{idx + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{barber.name}</p>
                    <p className="text-[10px] text-muted-foreground">{barber.role}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-muted-foreground">{barber.clients} clients</span>
                      <span className="flex items-center gap-0.5 text-[10px] text-yellow-600">
                        <Star className="w-2.5 h-2.5 fill-yellow-500" />
                        {barber.rating}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">{barber.revenue}</p>
                    <p className="text-[9px] text-muted-foreground">Revenue</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Key Insights */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />

        <div className="relative z-10 p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Key Insights</h3>
              <p className="text-[10px] text-muted-foreground">AI-powered analysis</p>
            </div>
          </div>

          <div className="space-y-3">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="p-3 rounded-lg border border-border/30 bg-gradient-to-br from-white/50 to-white/30"
              >
                <div className="flex items-start gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10">
                    <insight.icon className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-muted-foreground">{insight.title}</p>
                    <p className="text-sm font-semibold text-foreground">{insight.value}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-muted-foreground">{insight.detail}</span>
                      <span className="text-[9px] font-semibold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                        {insight.trend}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Goals Progress */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />

        <div className="relative z-10 p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Target className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Monthly Goals</h3>
              <p className="text-[10px] text-muted-foreground">Track your targets</p>
            </div>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => {
              const percentage = Math.round((goal.current / goal.target) * 100)
              return (
                <div key={goal.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-foreground">{goal.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {goal.unit}
                      {goal.current.toLocaleString()} / {goal.unit}
                      {goal.target.toLocaleString()}
                    </span>
                  </div>
                  <div className="relative h-2 bg-muted/50 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-y-0 left-0 rounded-full transition-all duration-500",
                        percentage >= 90
                          ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                          : percentage >= 70
                            ? "bg-gradient-to-r from-blue-400 to-blue-500"
                            : "bg-gradient-to-r from-orange-400 to-orange-500",
                      )}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-end mt-1">
                    <span
                      className={cn(
                        "text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                        percentage >= 90
                          ? "text-emerald-600 bg-emerald-500/10"
                          : percentage >= 70
                            ? "text-blue-600 bg-blue-500/10"
                            : "text-orange-600 bg-orange-500/10",
                      )}
                    >
                      {percentage}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>
    </div>
  )
}
