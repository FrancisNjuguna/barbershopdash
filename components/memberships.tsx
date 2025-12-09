"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Crown,
  Star,
  Zap,
  TrendingUp,
  Sparkles,
  Users,
  DollarSign,
  ArrowUpRight,
  Award,
  Gem,
  Flame,
  CheckCircle2,
} from "lucide-react"

const membershipTiers = [
  {
    name: "Gold",
    members: 86,
    revenue: "$4,300",
    monthlyRevenue: "$4,300/mo",
    color: "from-amber-400 to-amber-600",
    icon: Crown,
    percentage: 86,
    benefits: ["20% Discount", "Priority Booking", "Free Products"],
    growth: "+12%",
    avgValue: "$50",
  },
  {
    name: "Silver",
    members: 64,
    revenue: "$1,920",
    monthlyRevenue: "$1,920/mo",
    color: "from-slate-400 to-slate-500",
    icon: Star,
    percentage: 64,
    benefits: ["15% Discount", "Priority Queue"],
    growth: "+8%",
    avgValue: "$30",
  },
  {
    name: "Bronze",
    members: 36,
    revenue: "$720",
    monthlyRevenue: "$720/mo",
    color: "from-orange-600 to-orange-700",
    icon: Zap,
    percentage: 36,
    benefits: ["10% Discount"],
    growth: "+5%",
    avgValue: "$20",
  },
]

const recentMembers = [
  { name: "Marcus Lee", tier: "Gold", joined: "Today", avatar: "ML", value: "$50" },
  { name: "David Kim", tier: "Silver", joined: "Yesterday", avatar: "DK", value: "$30" },
  { name: "Tyler Rose", tier: "Gold", joined: "2 days ago", avatar: "TR", value: "$50" },
  { name: "Alex Chen", tier: "Bronze", joined: "3 days ago", avatar: "AC", value: "$20" },
]

const totalMembers = membershipTiers.reduce((sum, tier) => sum + tier.members, 0)
const totalRevenue = membershipTiers.reduce((sum, tier) => sum + parseInt(tier.revenue.replace("$", "").replace(",", "")), 0)

export function Memberships() {
  return (
    <Card className="group relative overflow-hidden bg-background/75 backdrop-blur-xl border border-border/40 h-full shadow-lg shadow-black/10">
      {/* Glassmorphism background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/[0.05] via-emerald-500/[0.02] to-transparent" />
      <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-bl from-amber-500/10 via-amber-500/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-emerald-500/6 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <CardHeader className="relative z-10 pb-3 pt-4 px-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 via-amber-600/20 to-emerald-500/20 backdrop-blur-sm border border-amber-500/30 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <CardTitle className="text-base font-bold tracking-tight">Membership Program</CardTitle>
              <p className="text-[10px] text-muted-foreground mt-0.5">Premium tier analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-600 font-semibold">
            <TrendingUp className="w-3 h-3" />
            +12 this week
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-1.5 mb-3">
          <div className="group relative overflow-hidden rounded-lg border border-amber-500/15 bg-gradient-to-br from-amber-500/8 via-amber-500/4 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <Users className="w-3 h-3 text-amber-500" />
            </div>
            <div className="text-sm font-bold text-foreground">{totalMembers}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Total Members</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-emerald-500/15 bg-gradient-to-br from-emerald-500/8 via-emerald-500/4 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <DollarSign className="w-3 h-3 text-emerald-500" />
            </div>
            <div className="text-sm font-bold text-foreground">${totalRevenue.toLocaleString()}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Monthly MRR</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <Award className="w-3 h-3 text-foreground/50" />
            </div>
            <div className="text-sm font-bold text-foreground">3</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Active Tiers</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-5 pb-4 space-y-3">
        {/* Tiers overview */}
        <div className="space-y-2">
          {membershipTiers.map((tier, index) => (
            <div
              key={tier.name}
              className="group relative overflow-hidden rounded-lg border border-border/30 bg-gradient-to-br from-white/40 via-white/25 to-transparent p-2.5 hover:border-amber-500/30 hover:shadow-md hover:shadow-amber-500/10 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tier.color} flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform`}
                  >
                    <tier.icon className="w-5 h-5 text-white" />
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-background flex items-center justify-center">
                      <Flame className="w-1.5 h-1.5 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-sm font-bold text-foreground">{tier.name}</span>
                        <span className="text-[9px] px-1 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold border border-emerald-500/20">
                          {tier.growth}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-0.5">
                          <Users className="w-2.5 h-2.5" />
                          {tier.members} members
                        </span>
                        <span className="flex items-center gap-0.5">
                          <DollarSign className="w-2.5 h-2.5" />
                          {tier.avgValue} avg
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-600">{tier.monthlyRevenue}</div>
                    </div>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-1.5">
                    <div
                      className={`h-full bg-gradient-to-r ${tier.color} rounded-full transition-all duration-700 shadow-sm`}
                      style={{ width: `${tier.percentage}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {tier.benefits.map((benefit, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold border border-emerald-500/20"
                      >
                        <CheckCircle2 className="w-2 h-2" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent members */}
        <div className="pt-3 border-t border-border/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Gem className="w-3.5 h-3.5 text-amber-500" />
              Recent Sign-ups
            </p>
            <button className="text-[10px] text-emerald-500 hover:text-emerald-400 font-semibold flex items-center gap-0.5">
              View All <ArrowUpRight className="w-2.5 h-2.5" />
            </button>
          </div>
          <div className="space-y-1.5">
            {recentMembers.map((member, i) => (
              <div
                key={i}
                className="group flex items-center gap-2 p-2 rounded-lg bg-gradient-to-r from-white/40 via-white/25 to-transparent border border-border/30 hover:border-amber-500/30 hover:bg-amber-500/5 transition-all duration-200 backdrop-blur-sm"
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center text-[10px] font-bold border-2 border-emerald-500/20 shadow-sm">
                    {member.avatar}
                  </div>
                  {member.tier === "Gold" && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-background flex items-center justify-center">
                      <Crown className="w-1.5 h-1.5 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{member.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[9px] text-muted-foreground">{member.joined}</span>
                    <span className="text-[9px] text-emerald-600 font-semibold">• {member.value}/mo</span>
                  </div>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold border shrink-0 ${
                    member.tier === "Gold"
                      ? "bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-600 border-amber-500/40 shadow-sm shadow-amber-500/20"
                      : member.tier === "Silver"
                        ? "bg-gradient-to-r from-slate-500/20 to-slate-600/20 text-slate-400 border-slate-500/40"
                        : "bg-gradient-to-r from-orange-600/20 to-orange-700/20 text-orange-600 border-orange-600/40"
                  }`}
                >
                  {member.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 via-emerald-500/30 to-transparent" />
    </Card>
  )
}
