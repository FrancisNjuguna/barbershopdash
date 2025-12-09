"use client"

import {
  DollarSign,
  Users,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Crown,
  Scissors,
  Star,
} from "lucide-react"

const stats = [
  {
    label: "Today's Revenue",
    value: "$2,847",
    change: "+12.5%",
    positive: true,
    icon: DollarSign,
    description: "vs yesterday",
    gradient: "from-emerald-500/20 via-emerald-500/10 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    sparkline: [1800, 2000, 1900, 2100, 2200, 2400, 2300, 2500, 2600, 2847],
  },
  {
    label: "Active Clients",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    icon: Users,
    description: "this month",
    gradient: "from-foreground/5 via-foreground/3 to-transparent",
    iconBg: "bg-gradient-to-br from-foreground/20 to-foreground/10",
    sparkline: [1000, 1050, 1100, 1120, 1150, 1180, 1200, 1220, 1250, 1284],
  },
  {
    label: "Appointments",
    value: "24",
    change: "+3",
    positive: true,
    icon: Calendar,
    description: "today",
    gradient: "from-emerald-500/15 via-emerald-500/5 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-400/80 to-emerald-600/80",
    sparkline: [15, 18, 16, 20, 19, 22, 21, 23, 24, 24],
  },
  {
    label: "Avg. Service",
    value: "$68",
    change: "+5.4%",
    positive: true,
    icon: TrendingUp,
    description: "this week",
    gradient: "from-foreground/5 via-foreground/3 to-transparent",
    iconBg: "bg-gradient-to-br from-foreground/20 to-foreground/10",
    sparkline: [55, 58, 60, 62, 63, 65, 64, 66, 67, 68],
  },
  {
    label: "Wait Time",
    value: "12m",
    change: "-4m",
    positive: true,
    icon: Clock,
    description: "current avg",
    gradient: "from-emerald-500/10 via-emerald-500/5 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    sparkline: [18, 16, 17, 15, 14, 13, 14, 13, 12, 12],
  },
  {
    label: "Members",
    value: "186",
    change: "+12",
    positive: true,
    icon: Crown,
    description: "active plans",
    gradient: "from-emerald-500/20 via-emerald-500/10 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    sparkline: [150, 160, 165, 170, 172, 175, 178, 180, 183, 186],
  },
  {
    label: "Services Done",
    value: "18",
    change: "+5",
    positive: true,
    icon: Scissors,
    description: "today",
    gradient: "from-foreground/5 via-foreground/3 to-transparent",
    iconBg: "bg-gradient-to-br from-foreground/20 to-foreground/10",
    sparkline: [10, 12, 11, 13, 14, 15, 16, 17, 17, 18],
  },
  {
    label: "Rating",
    value: "4.9",
    change: "+0.1",
    positive: true,
    icon: Star,
    description: "avg score",
    gradient: "from-emerald-500/15 via-emerald-500/5 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-400/80 to-emerald-600/80",
    sparkline: [4.5, 4.6, 4.65, 4.7, 4.75, 4.8, 4.85, 4.87, 4.88, 4.9],
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map((stat, index) => {
        const maxValue = Math.max(...stat.sparkline)
        const minValue = Math.min(...stat.sparkline)
        const range = maxValue - minValue

        return (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-xl bg-white/15 backdrop-blur-lg border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* Very subtle glassmorphism gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent" />
            
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-xl border border-emerald-500/0 group-hover:border-emerald-500/30 transition-all duration-300" />

            <div className="relative z-10 p-5">
              {/* Top section with label and trend */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2.5 rounded-lg ${stat.iconBg} shadow-sm`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground/70 mb-1">{stat.label}</p>
                    <span className="text-[11px] text-muted-foreground">{stat.description}</span>
                  </div>
                </div>
                {/* Percentage/trend indicator in top right */}
                <div
                  className={`flex items-center gap-0.5 px-2 py-1 rounded-full text-[10px] font-semibold ${
                    stat.positive
                      ? "bg-emerald-500/15 text-emerald-600 border border-emerald-500/25"
                      : "bg-red-500/15 text-red-600 border border-red-500/25"
                  }`}
                >
                  {stat.positive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                  {stat.change}
                </div>
              </div>

              {/* Main content area with value and chart */}
              <div className="flex items-end justify-between gap-4">
                {/* Large metric value */}
                <div className="flex-1">
                  <p className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</p>
                </div>

                {/* Vertical bar chart on the right - showing actual data differences */}
                <div className="flex items-end gap-1.5 h-14 bg-emerald-500/10 rounded-lg px-3.5 py-2 border border-emerald-500/20">
                  {stat.sparkline.slice(-6).map((value, i) => {
                    // Calculate height based on actual value relative to max in this subset
                    const subset = stat.sparkline.slice(-6)
                    const subsetMax = Math.max(...subset)
                    const subsetMin = Math.min(...subset)
                    const subsetRange = subsetMax - subsetMin
                    const height = subsetRange > 0 ? ((value - subsetMin) / subsetRange) * 100 : 50
                    const isLast = i === subset.length - 1
                    return (
                      <div
                        key={i}
                        className={`w-3 rounded-t transition-all duration-300 ${
                          isLast
                            ? "bg-gradient-to-t from-emerald-400 to-emerald-500"
                            : "bg-emerald-500/50"
                        }`}
                        style={{ height: `${Math.max(height, 15)}%` }}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
