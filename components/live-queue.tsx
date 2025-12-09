"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Clock, MoreVertical, Zap } from "lucide-react"

const queueItems = [
  {
    position: 1,
    name: "Chris Brown",
    service: "Buzz Cut",
    wait: "Now",
    status: "serving",
    barber: "Andre",
    avatar: "CB",
  },
  {
    position: 2,
    name: "Tyler Smith",
    service: "Fade + Design",
    wait: "~15m",
    status: "next",
    barber: "Marcus",
    avatar: "TS",
  },
  {
    position: 3,
    name: "Kevin Davis",
    service: "Beard Trim",
    wait: "~25m",
    status: "waiting",
    barber: "James",
    avatar: "KD",
  },
  {
    position: 4,
    name: "Jason Miller",
    service: "Classic Cut",
    wait: "~40m",
    status: "waiting",
    barber: "Andre",
    avatar: "JM",
  },
  { position: 5, name: "Ryan Lee", service: "Fade", wait: "~55m", status: "waiting", barber: "Marcus", avatar: "RL" },
]

export function LiveQueue() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full blur-xl" />

      <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-3 pt-5 px-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <CardTitle className="text-lg font-bold tracking-tight">Live Queue</CardTitle>
            <span className="flex items-center gap-1.5 mt-0.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[13px] text-emerald-500 font-semibold">Live</span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border/30 text-sm text-muted-foreground font-medium">
          <Users className="w-3.5 h-3.5" />
          {queueItems.length} waiting
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5">
        <div className="space-y-2">
          {queueItems.map((item) => (
            <div
              key={item.position}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                item.status === "serving"
                  ? "bg-gradient-to-r from-emerald-500/15 via-emerald-500/10 to-transparent border border-emerald-500/30 shadow-lg shadow-emerald-500/10"
                  : item.status === "next"
                    ? "bg-muted/60 border border-border/30"
                    : "bg-muted/30 hover:bg-muted/50"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  item.status === "serving"
                    ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/40"
                    : "bg-foreground/10 text-foreground/50"
                }`}
              >
                {item.position}
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center text-[12px] font-bold border border-emerald-500/10">
                {item.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold truncate">{item.name}</p>
                <p className="text-[13px] text-muted-foreground">
                  {item.service} <span className="text-emerald-500">•</span> {item.barber}
                </p>
              </div>
              <div className="text-right flex items-center gap-2">
                <div>
                  <p
                    className={`text-base font-bold ${item.status === "serving" ? "text-emerald-500" : "text-muted-foreground"}`}
                  >
                    {item.wait}
                  </p>
                  {item.status === "serving" && (
                    <p className="text-[11px] text-emerald-500 uppercase tracking-widest font-bold">In Chair</p>
                  )}
                </div>
                <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>
              Avg. wait: <span className="font-bold text-foreground">18 min</span>
            </span>
          </div>
          <button className="text-sm font-bold text-emerald-500 hover:text-emerald-400 transition-colors">
            Manage Queue →
          </button>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
