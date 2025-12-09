"use client"

import { TrendingUp, TrendingDown, Package, Droplets, ScissorsIcon, Sparkles } from "lucide-react"

const categories = [
  { name: "Hair Products", count: 86, value: "$6,240", icon: Sparkles, color: "emerald", change: +12 },
  { name: "Beard Care", count: 42, value: "$3,180", icon: ScissorsIcon, color: "blue", change: +8 },
  { name: "Styling Tools", count: 38, value: "$4,520", icon: Package, color: "purple", change: -3 },
  { name: "Skincare", count: 54, value: "$2,840", icon: Droplets, color: "cyan", change: +15 },
]

const colorMap: Record<string, { bg: string; text: string; gradient: string }> = {
  emerald: {
    bg: "from-emerald-500/20 to-emerald-600/10",
    text: "text-emerald-500",
    gradient: "from-emerald-400 to-emerald-600",
  },
  blue: { bg: "from-blue-500/20 to-blue-600/10", text: "text-blue-500", gradient: "from-blue-400 to-blue-600" },
  purple: {
    bg: "from-purple-500/20 to-purple-600/10",
    text: "text-purple-500",
    gradient: "from-purple-400 to-purple-600",
  },
  cyan: { bg: "from-cyan-500/20 to-cyan-600/10", text: "text-cyan-500", gradient: "from-cyan-400 to-cyan-600" },
}

export function InventoryStats() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {categories.map((cat) => {
        const colors = colorMap[cat.color]
        return (
          <div
            key={cat.name}
            className="group relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-0.5"
          >
            <div
              className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${colors.bg} rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
            />

            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${colors.gradient} shadow-lg`}>
                  <cat.icon className="w-4 h-4 text-white" />
                </div>
                <div
                  className={`flex items-center gap-1 text-xs font-semibold ${cat.change >= 0 ? "text-emerald-500" : "text-red-500"}`}
                >
                  {cat.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {cat.change >= 0 ? "+" : ""}
                  {cat.change}%
                </div>
              </div>

              <h3 className="text-sm font-semibold text-foreground mb-1">{cat.name}</h3>

              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-foreground">{cat.count}</span>
                  <span className="text-xs text-muted-foreground">items</span>
                </div>
                <span className={`text-sm font-semibold ${colors.text}`}>{cat.value}</span>
              </div>

              <div className="mt-3 h-1.5 rounded-full bg-muted/50 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${colors.gradient}`}
                  style={{ width: `${(cat.count / 100) * 100}%` }}
                />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/0 to-transparent group-hover:via-emerald-500/40 transition-all duration-300" />
          </div>
        )
      })}
    </div>
  )
}
