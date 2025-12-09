"use client"

import { Clock, Sparkles, Users, CheckCircle, AlertCircle, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

const quickStats = [
  { label: "Total Shifts", value: "24", subtext: "this week", icon: Clock },
  { label: "Staff On Duty", value: "6", subtext: "today", icon: Users },
  { label: "Shifts Filled", value: "96%", subtext: "coverage", icon: CheckCircle },
  { label: "Open Slots", value: "3", subtext: "needs coverage", icon: AlertCircle },
]

interface ScheduleHeaderProps {
  selectedDate: Date
  view: "day" | "week" | "month"
  onViewChange: (view: "day" | "week" | "month") => void
}

export function ScheduleHeader({ selectedDate, view, onViewChange }: ScheduleHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />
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
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-emerald-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Staff Schedule</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage shifts, availability, and time off</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 border border-border/50 rounded-lg overflow-hidden bg-card/50">
              {(["day", "week", "month"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => onViewChange(v)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium capitalize transition-all",
                    view === v
                      ? "bg-emerald-500 text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 border border-border/50 rounded-lg bg-card/50 px-1">
              <button className="p-1.5 hover:bg-muted/50 rounded transition-colors">
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <span className="text-xs font-medium text-foreground px-2 min-w-[120px] text-center">
                {format(
                  selectedDate,
                  view === "day" ? "MMM d, yyyy" : view === "week" ? "'Week of' MMM d" : "MMMM yyyy",
                )}
              </span>
              <button className="p-1.5 hover:bg-muted/50 rounded transition-colors">
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <Button size="sm" className="h-9 px-4 text-xs bg-emerald-500 hover:bg-emerald-600 text-white">
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Shift
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                    <span className="text-xs text-muted-foreground">{stat.subtext}</span>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                  <stat.icon className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
