"use client"

import { Crown, Star, Zap, Shield, Check, ChevronRight, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Bronze",
    icon: Shield,
    color: "amber",
    pointsRequired: 0,
    pointsMultiplier: "1x",
    members: 892,
    benefits: ["1 point per $1 spent", "Birthday reward", "Early access to deals"],
    gradient: "from-amber-600 to-amber-700",
  },
  {
    name: "Silver",
    icon: Star,
    color: "gray",
    pointsRequired: 500,
    pointsMultiplier: "1.5x",
    members: 456,
    benefits: ["1.5x points", "Free beard trim", "Priority booking", "10% off products"],
    gradient: "from-gray-400 to-gray-500",
  },
  {
    name: "Gold",
    icon: Zap,
    color: "yellow",
    pointsRequired: 1500,
    pointsMultiplier: "2x",
    members: 312,
    benefits: ["2x points", "Free monthly service", "VIP lounge access", "20% off products", "Free styling products"],
    gradient: "from-yellow-400 to-yellow-500",
  },
  {
    name: "Platinum",
    icon: Crown,
    color: "purple",
    pointsRequired: 5000,
    pointsMultiplier: "3x",
    members: 87,
    benefits: [
      "3x points",
      "All Gold benefits",
      "Personal barber",
      "Free products monthly",
      "Exclusive events",
      "Concierge service",
    ],
    gradient: "from-purple-400 to-purple-600",
  },
]

export function LoyaltyTiers() {
  return (
    <div className="grid grid-cols-4 gap-5">
      {tiers.map((tier, idx) => (
        <div
          key={tier.name}
          className={cn(
            "relative overflow-hidden rounded-2xl border bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl group",
            idx === 3 ? "border-purple-500/40" : "border-border/40",
          )}
        >
          {/* Header gradient */}
          <div className={cn("h-24 bg-gradient-to-br relative", tier.gradient)}>
            <div className="absolute inset-0 bg-black/20" />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, white 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />
            <div className="relative z-10 flex flex-col items-center justify-center h-full">
              <tier.icon className="w-8 h-8 text-white mb-1" />
              <h3 className="text-lg font-bold text-white">{tier.name}</h3>
            </div>
            {idx === 3 && (
              <div className="absolute top-2 right-2 px-2 py-0.5 text-[9px] font-bold bg-white/20 text-white rounded-full backdrop-blur-sm">
                TOP TIER
              </div>
            )}
          </div>

          <div className="p-4">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded-xl bg-muted/50 text-center">
                <p className="text-lg font-bold text-foreground">{tier.pointsRequired}</p>
                <p className="text-[10px] text-muted-foreground">Points to unlock</p>
              </div>
              <div className="p-3 rounded-xl bg-muted/50 text-center">
                <p className="text-lg font-bold text-foreground">{tier.pointsMultiplier}</p>
                <p className="text-[10px] text-muted-foreground">Points multiplier</p>
              </div>
            </div>

            {/* Members count */}
            <div className="flex items-center gap-2 mb-4 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Users className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-medium text-emerald-600">{tier.members} members</span>
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-foreground mb-2">Benefits</p>
              {tier.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-emerald-600" />
                  </div>
                  <span className="text-xs text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Edit button */}
            <Button variant="outline" size="sm" className="w-full mt-4 h-8 text-xs bg-transparent">
              Edit Tier
              <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </div>

          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent",
              tier.gradient.replace("from-", "via-").split(" ")[0],
            )}
          />
        </div>
      ))}
    </div>
  )
}
