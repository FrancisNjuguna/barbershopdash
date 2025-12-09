"use client"

import { Gift, Users, Award, Coins, TrendingUp, Settings2, Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const quickStats = [
  { label: "Total Members", value: "1,847", subtext: "enrolled", icon: Users, trend: "+156" },
  { label: "Points Issued", value: "284K", subtext: "this month", icon: Coins, trend: "+24%" },
  { label: "Rewards Claimed", value: "342", subtext: "this month", icon: Gift, trend: "+18%" },
  { label: "Retention Rate", value: "94%", subtext: "loyalty", icon: TrendingUp, trend: "+3%" },
]

const tabs = [
  { id: "tiers", label: "Loyalty Tiers", icon: Award },
  { id: "rewards", label: "Rewards Catalog", icon: Gift },
  { id: "members", label: "Members", icon: Users },
]

interface LoyaltyHeaderProps {
  activeTab: string
  onTabChange: (tab: any) => void
}

export function LoyaltyHeader({ activeTab, onTabChange }: LoyaltyHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-purple-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/8 to-transparent rounded-full blur-2xl" />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                <Gift className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-purple-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Loyalty Program</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Reward your clients and build lasting relationships
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 px-3 text-xs border-border/50 bg-card/50">
              <Settings2 className="w-3.5 h-3.5 mr-1.5" />
              Settings
            </Button>
            <Button
              size="sm"
              className="h-9 px-4 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25 font-semibold"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Reward
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                    <span className="text-xs text-muted-foreground">{stat.subtext}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10">
                    <stat.icon className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                    {stat.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/25"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </div>
  )
}
