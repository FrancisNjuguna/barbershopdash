"use client"

import { TrendingUp, Target, Award, Sparkles, Users, Timer, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export function TodaySummary() {
  return (
    <div className="relative -mx-6 overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-500/8 to-transparent rounded-full blur-2xl" />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 px-6 py-4">
        <div className="flex items-center justify-between gap-5">
          {/* Left: 80% to goal badge */}
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent backdrop-blur-sm shadow-lg shadow-emerald-500/10">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/20">
              <Sparkles className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <p className="text-[10px] font-medium text-muted-foreground mb-0.5">Goal Progress</p>
              <p className="text-lg font-bold text-emerald-500">80%</p>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            {/* Daily Goal */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">Daily Goal</p>
                <div className="flex items-baseline gap-1 mb-0.5">
                  <span className="text-sm font-bold text-foreground">$4,000</span>
                  <span className="text-[10px] text-muted-foreground">/ $5,000</span>
                </div>
                <Progress
                  value={80}
                  className="h-0.5 w-14 [&>div]:bg-gradient-to-r [&>div]:from-emerald-400 [&>div]:to-emerald-600"
                />
              </div>
            </div>

            {/* vs Last Friday */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/10 group-hover:from-green-500/20 group-hover:to-green-600/20 transition-colors">
                <TrendingUp className="w-3.5 h-3.5 text-green-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">vs Last Friday</p>
                <p className="text-sm font-bold text-green-600">+18%</p>
              </div>
            </div>

            {/* Top Performer */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                <Award className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">Top Performer</p>
                <p className="text-sm font-bold text-foreground">Marcus Reed</p>
              </div>
            </div>

            {/* Walk-ins Today */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10 group-hover:from-blue-500/20 group-hover:to-blue-600/20 transition-colors">
                <Users className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">Walk-ins</p>
                <p className="text-sm font-bold text-foreground">8 clients</p>
              </div>
            </div>

            {/* Efficiency */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 group-hover:from-purple-500/20 group-hover:to-purple-600/20 transition-colors">
                <Timer className="w-3.5 h-3.5 text-purple-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">Efficiency</p>
                <p className="text-sm font-bold text-foreground">94%</p>
              </div>
            </div>

            {/* Peak Hour */}
            <div className="group flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-medium mb-0.5">Peak Hour</p>
                <p className="text-sm font-bold text-foreground">2-4 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
