"use client"

import { Crown, Star, Trophy, Check, Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const tiers = [
  {
    id: "basic",
    name: "Basic",
    icon: Star,
    price: "$29",
    period: "/month",
    members: 412,
    color: "from-gray-400 to-gray-600",
    borderColor: "border-gray-500/30",
    features: ["10% off all services", "Priority booking", "Birthday reward"],
  },
  {
    id: "premium",
    name: "Premium",
    icon: Crown,
    price: "$59",
    period: "/month",
    members: 279,
    color: "from-emerald-400 to-emerald-600",
    borderColor: "border-emerald-500/30",
    features: ["20% off all services", "VIP priority", "Free scalp treatment", "Exclusive events"],
  },
  {
    id: "platinum",
    name: "Platinum",
    icon: Trophy,
    price: "$99",
    period: "/month",
    members: 156,
    color: "from-purple-400 to-purple-600",
    borderColor: "border-purple-500/30",
    features: ["30% off all services", "Concierge service", "Free products", "Partner perks", "1-on-1 styling"],
  },
]

interface MembershipsTiersProps {
  selectedTier: string
  onSelectTier: (tier: string) => void
}

export function MembershipsTiers({ selectedTier, onSelectTier }: MembershipsTiersProps) {
  return (
    <div className="grid grid-cols-3 gap-5">
      {tiers.map((tier) => {
        const Icon = tier.icon
        const isSelected = selectedTier === tier.id

        return (
          <div
            key={tier.id}
            onClick={() => onSelectTier(tier.id)}
            className={`group relative overflow-hidden rounded-2xl border ${tier.borderColor} bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer ${
              isSelected ? "ring-2 ring-emerald-500 ring-offset-2 ring-offset-background" : ""
            }`}
          >
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
            <div
              className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${tier.color} opacity-10 rounded-full blur-3xl`}
            />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                backgroundSize: "30px 30px",
              }}
            />

            <div className="relative z-10 p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground tracking-tight">{tier.name}</h3>
                    <p className="text-xs text-muted-foreground">{tier.members} members</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 hover:bg-white/10">
                    <Edit2 className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 hover:bg-red-500/10 hover:text-red-500">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                {tier.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div
                      className={`w-4 h-4 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                    <span className="text-xs text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <Button
                className={`w-full mt-4 bg-gradient-to-r ${tier.color} hover:opacity-90 text-white shadow-lg font-semibold`}
              >
                Manage Tier
              </Button>
            </div>

            {/* Bottom accent */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent`}
            />
          </div>
        )
      })}
    </div>
  )
}
