"use client"

import { Search, Filter, Crown, Star, Zap, Shield, MoreVertical, Gift, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const members = [
  { id: 1, name: "Michael Johnson", tier: "Platinum", points: 8450, visits: 67, joined: "Jan 2023", avatar: "MJ" },
  { id: 2, name: "David Williams", tier: "Gold", points: 3200, visits: 34, joined: "Mar 2023", avatar: "DW" },
  { id: 3, name: "James Brown", tier: "Gold", points: 2850, visits: 28, joined: "Apr 2023", avatar: "JB" },
  { id: 4, name: "Robert Taylor", tier: "Silver", points: 980, visits: 15, joined: "Jun 2023", avatar: "RT" },
  { id: 5, name: "Chris Evans", tier: "Silver", points: 750, visits: 12, joined: "Jul 2023", avatar: "CE" },
  { id: 6, name: "Tom Harris", tier: "Bronze", points: 320, visits: 6, joined: "Sep 2023", avatar: "TH" },
]

const tierConfig: Record<string, { icon: any; gradient: string; color: string }> = {
  Bronze: { icon: Shield, gradient: "from-amber-600 to-amber-700", color: "amber" },
  Silver: { icon: Star, gradient: "from-gray-400 to-gray-500", color: "gray" },
  Gold: { icon: Zap, gradient: "from-yellow-400 to-yellow-500", color: "yellow" },
  Platinum: { icon: Crown, gradient: "from-purple-400 to-purple-600", color: "purple" },
}

export function LoyaltyMembers() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.02] via-transparent to-purple-500/[0.02]" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="p-4 border-b border-border/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search members..."
                  className="w-64 h-9 pl-9 pr-4 text-xs bg-muted/50 border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
              <Button variant="outline" size="sm" className="h-9 text-xs bg-transparent">
                <Filter className="w-3.5 h-3.5 mr-1.5" />
                Filter
              </Button>
            </div>
            <Button size="sm" className="h-9 text-xs bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <Gift className="w-3.5 h-3.5 mr-1.5" />
              Bulk Reward
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Member</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Tier</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Points</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Visits</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Joined</th>
                <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const config = tierConfig[member.tier]
                return (
                  <tr key={member.id} className="border-b border-border/20 hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                          {member.avatar}
                        </div>
                        <span className="text-sm font-medium text-foreground">{member.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div
                        className={cn(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
                          `bg-${config.color}-500/10 text-${config.color}-600`,
                        )}
                      >
                        <config.icon className="w-3 h-3" />
                        {member.tier}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold text-foreground">{member.points.toLocaleString()}</span>
                        <TrendingUp className="w-3 h-3 text-emerald-500" />
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{member.visits}</td>
                    <td className="p-4 text-sm text-muted-foreground">{member.joined}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="outline" size="sm" className="h-7 text-[10px] bg-transparent">
                          Award Points
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </div>
  )
}
