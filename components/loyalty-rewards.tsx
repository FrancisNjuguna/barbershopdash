"use client"

import { Gift, Scissors, Sparkles, Package, Coffee, Percent, Users, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const rewards = [
  { id: 1, name: "Free Classic Haircut", points: 500, icon: Scissors, claimed: 156, available: true, tier: "Bronze" },
  { id: 2, name: "50% Off Premium Cut", points: 300, icon: Percent, claimed: 234, available: true, tier: "Bronze" },
  { id: 3, name: "Free Beard Trim", points: 250, icon: Sparkles, claimed: 189, available: true, tier: "Silver" },
  { id: 4, name: "Styling Product Bundle", points: 750, icon: Package, claimed: 67, available: true, tier: "Gold" },
  { id: 5, name: "VIP Experience Day", points: 2000, icon: Gift, claimed: 23, available: true, tier: "Platinum" },
  { id: 6, name: "Free Hot Towel Service", points: 150, icon: Coffee, claimed: 312, available: true, tier: "Bronze" },
]

export function LoyaltyRewards() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {rewards.map((reward) => (
        <div
          key={reward.id}
          className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:border-border/60 group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.02] via-transparent to-purple-500/[0.02]" />
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <reward.icon className="w-6 h-6 text-white" />
              </div>
              <span
                className={cn(
                  "px-2 py-0.5 text-[10px] font-semibold rounded-full",
                  reward.tier === "Bronze" && "bg-amber-500/10 text-amber-600",
                  reward.tier === "Silver" && "bg-gray-500/10 text-gray-600",
                  reward.tier === "Gold" && "bg-yellow-500/10 text-yellow-600",
                  reward.tier === "Platinum" && "bg-purple-500/10 text-purple-600",
                )}
              >
                {reward.tier}+
              </span>
            </div>

            <h3 className="text-sm font-semibold text-foreground mb-1">{reward.name}</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-purple-600">{reward.points}</span>
              <span className="text-xs text-muted-foreground">points</span>
            </div>

            <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-muted/50">
              <Users className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{reward.claimed} claimed</span>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="outline" size="sm" className="flex-1 h-8 text-xs bg-transparent">
                <Edit className="w-3 h-3 mr-1" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10 bg-transparent"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        </div>
      ))}
    </div>
  )
}
