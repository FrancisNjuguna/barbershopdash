"use client"

import { Users, Plus, Download, Upload, Settings2, Sparkles, TrendingUp, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TeamExport } from "./team-export"
import type { Barber } from "./team-page-content"

interface TeamHeaderProps {
  barbers: Barber[]
  onAddClick: () => void
}

const getQuickStats = (barbers: Barber[]) => {
  const active = barbers.filter((b) => b.status === "active").length
  const total = barbers.length
  const totalClients = barbers.reduce((sum, b) => sum + b.clientsToday, 0)
  const totalRevenue = barbers.reduce((sum, b) => {
    const revenue = parseFloat(b.revenueToday.replace("$", ""))
    return sum + revenue
  }, 0)
  const avgRating = barbers.reduce((sum, b) => sum + b.rating, 0) / barbers.length

  return [
    { label: "Total Barbers", value: total.toString(), subtext: "team members", icon: Users, trend: `${active} active` },
    { label: "Today's Clients", value: totalClients.toString(), subtext: "appointments", icon: Clock, trend: "+12%" },
    { label: "Revenue Today", value: `$${totalRevenue}`, subtext: "earned", icon: TrendingUp, trend: "+8%" },
    { label: "Avg Rating", value: avgRating.toFixed(1), subtext: "stars", icon: Award, trend: "excellent" },
  ]
}

export function TeamHeader({ barbers, onAddClick }: TeamHeaderProps) {
  const quickStats = getQuickStats(barbers)

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      {/* Premium background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/8 to-transparent rounded-full blur-2xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-6">
        {/* Top Row */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-emerald-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Team Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage your barbers, schedules, and availability</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
            >
              <Upload className="w-3.5 h-3.5 mr-1.5" />
              Import
            </Button>
            <TeamExport barbers={barbers} />
            <Button
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
            >
              <Settings2 className="w-3.5 h-3.5 mr-1.5" />
              Settings
            </Button>
            <Button
              size="sm"
              onClick={onAddClick}
              className="h-9 px-4 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 font-semibold"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Barber
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5"
            >
              {/* Subtle gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                    <span className="text-xs text-muted-foreground">{stat.subtext}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                    <stat.icon className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                    {stat.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
