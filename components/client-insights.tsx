"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  UserPlus,
  RefreshCw,
  Star,
  Calendar,
  PieChart,
  TrendingUp,
  ArrowUpRight,
  Crown,
  Award,
  Target,
  Sparkles,
  DollarSign,
  Activity,
} from "lucide-react"

const insights = [
  { label: "New Clients", value: "24", change: "+8%", icon: UserPlus, color: "from-blue-500 to-blue-600" },
  { label: "Returning", value: "156", change: "+12%", icon: RefreshCw, color: "from-green-500 to-green-600" },
  { label: "VIP Members", value: "86", change: "+5%", icon: Star, color: "from-emerald-500 to-emerald-600" },
  { label: "Avg. Visits/Mo", value: "2.4", change: "+0.3", icon: Calendar, color: "from-purple-500 to-purple-600" },
]

const topClients = [
  { name: "Marcus Lee", visits: 24, spent: "$1,840", avatar: "ML", tier: "Gold", growth: "+15%" },
  { name: "David Kim", visits: 18, spent: "$1,520", avatar: "DK", tier: "Silver", growth: "+8%" },
  { name: "Tyler Rose", visits: 16, spent: "$1,280", avatar: "TR", tier: "Gold", growth: "+12%" },
  { name: "Alex Chen", visits: 14, spent: "$980", avatar: "AC", tier: "Bronze", growth: "+5%" },
  { name: "Ryan Park", visits: 12, spent: "$840", avatar: "RP", tier: "Silver", growth: "+3%" },
]

const clientSegments = [
  { label: "Loyal (50+ visits)", count: 12, color: "from-emerald-500 to-emerald-600", percentage: 8 },
  { label: "Regular (20-49)", count: 48, color: "from-blue-500 to-blue-600", percentage: 32 },
  { label: "Occasional (10-19)", count: 64, color: "from-purple-500 to-purple-600", percentage: 43 },
  { label: "New (<10)", count: 26, color: "from-amber-500 to-amber-600", percentage: 17 },
]

export function ClientInsights() {
  const totalClients = insights.reduce((sum, item) => {
    if (item.label === "New Clients") return sum + parseInt(item.value)
    if (item.label === "Returning") return sum + parseInt(item.value)
    return sum
  }, 0)

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-2xl shadow-black/10">
      {/* Premium background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.04] via-emerald-500/[0.02] to-purple-500/[0.02]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/12 via-emerald-500/6 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/5 via-emerald-500/5 to-purple-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <CardHeader className="relative z-10 pb-4 pt-6 px-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 via-emerald-500 to-purple-500 shadow-lg shadow-blue-500/30">
              <PieChart className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold tracking-tight">Client Insights & Analytics</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Comprehensive client intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[12px] text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            +12% growth
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="group relative overflow-hidden rounded-lg border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <Users className="w-3.5 h-3.5 text-blue-500" />
            </div>
            <div className="text-base font-bold text-foreground">{totalClients}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Total Clients</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <Crown className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-base font-bold text-foreground">86</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">VIP Members</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <Target className="w-3.5 h-3.5 text-purple-500" />
            </div>
            <div className="text-base font-bold text-foreground">2.4</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Avg Visits</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/30 bg-gradient-to-br from-white/40 via-white/20 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <Activity className="w-3.5 h-3.5 text-foreground/60" />
            </div>
            <div className="text-base font-bold text-foreground">+12%</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Retention</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-6 pb-6 space-y-5">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          {insights.map((item) => (
            <div
              key={item.label}
              className="group/stat relative overflow-hidden p-4 rounded-xl bg-gradient-to-br from-white/40 via-white/20 to-transparent border border-border/30 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color} shadow-lg shadow-blue-500/25`}>
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {item.change}
                </span>
              </div>
              <p className="text-xl font-bold text-foreground mb-1">{item.value}</p>
              <p className="text-[11px] text-muted-foreground font-medium">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Client Segments */}
        <div className="pt-4 border-t border-border/30">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              Client Segments
            </p>
          </div>
          <div className="space-y-2.5">
            {clientSegments.map((segment, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{segment.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">{segment.count} clients</span>
                    <span className="font-bold text-emerald-600">{segment.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${segment.color} rounded-full transition-all duration-700 shadow-sm`}
                    style={{ width: `${segment.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top clients */}
        <div className="pt-4 border-t border-border/30">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              Top Clients
            </p>
            <button className="text-xs text-emerald-500 hover:text-emerald-400 font-semibold flex items-center gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {topClients.map((client, i) => (
              <div
                key={i}
                className="group flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-white/40 via-white/20 to-transparent border border-border/30 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-200"
              >
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center text-[12px] font-bold border-2 border-emerald-500/20 shadow-sm">
                    {client.avatar}
                  </div>
                  {client.tier === "Gold" && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-background flex items-center justify-center shadow-sm">
                      <Crown className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                  {i === 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 border-2 border-background flex items-center justify-center shadow-lg">
                      <span className="text-[8px] font-bold text-white">#1</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-bold text-foreground truncate">{client.name}</p>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold border ${
                        client.tier === "Gold"
                          ? "bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-600 border-amber-500/40"
                          : client.tier === "Silver"
                            ? "bg-gradient-to-r from-slate-500/20 to-slate-600/20 text-slate-400 border-slate-500/40"
                            : "bg-gradient-to-r from-orange-600/20 to-orange-700/20 text-orange-600 border-orange-600/40"
                      }`}
                    >
                      {client.tier}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-muted-foreground">{client.visits} visits</span>
                    <span className="text-[10px] text-muted-foreground">•</span>
                    <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {client.growth}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground">{client.spent}</div>
                  <div className="text-[10px] text-muted-foreground">total spent</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 via-emerald-500/40 via-purple-500/40 to-transparent" />
    </Card>
  )
}
