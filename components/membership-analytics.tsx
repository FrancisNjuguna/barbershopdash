"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { TrendingUp, Users, Crown, Star, Trophy } from "lucide-react"

const tierData = [
  { name: "Basic", value: 412, color: "#9ca3af", icon: Star },
  { name: "Premium", value: 279, color: "#10b981", icon: Crown },
  { name: "Platinum", value: 156, color: "#a855f7", icon: Trophy },
]

const revenueBreakdown = [
  { tier: "Platinum", revenue: "$15,444", percentage: 63 },
  { tier: "Premium", revenue: "$16,461", percentage: 67 },
  { tier: "Basic", revenue: "$11,948", percentage: 49 },
]

export function MembershipAnalytics() {
  return (
    <div className="space-y-5">
      {/* Distribution Chart */}
      <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Tier Distribution</h3>
              <p className="text-xs text-muted-foreground">Member breakdown</p>
            </div>
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {tierData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 mt-4">
            {tierData.map((tier) => {
              const Icon = tier.icon
              return (
                <div key={tier.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                    <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{tier.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-foreground">{tier.value}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Revenue Breakdown */}
      <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Revenue by Tier</h3>
              <p className="text-xs text-muted-foreground">Monthly breakdown</p>
            </div>
          </div>

          <div className="space-y-3">
            {revenueBreakdown.map((item) => (
              <div key={item.tier}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-muted-foreground">{item.tier}</span>
                  <span className="text-xs font-semibold text-foreground">{item.revenue}</span>
                </div>
                <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>
    </div>
  )
}
