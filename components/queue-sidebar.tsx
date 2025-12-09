"use client"

import { Clock, TrendingUp, AlertCircle, Users } from "lucide-react"

const barbers = [
  { name: "Marcus", status: "busy", client: "Alex Johnson", eta: "15m", avatar: "MJ" },
  { name: "Derek", status: "busy", client: "Tom Harris", eta: "8m", avatar: "DW" },
  { name: "Andre", status: "finishing", client: "Sam White", eta: "2m", avatar: "AK" },
  { name: "Tyler", status: "available", client: null, eta: null, avatar: "TM" },
]

const waitTimes = [
  { time: "9 AM", avg: 5 },
  { time: "10 AM", avg: 12 },
  { time: "11 AM", avg: 18 },
  { time: "12 PM", avg: 15 },
  { time: "1 PM", avg: 20 },
  { time: "2 PM", avg: 14 },
]

export function QueueSidebar() {
  return (
    <div className="space-y-5">
      {/* Barber Status */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Users className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Barber Status</h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {barbers.map((barber) => (
              <div
                key={barber.name}
                className="flex items-center gap-3 p-2 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {barber.avatar}
                  </div>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${
                      barber.status === "available"
                        ? "bg-emerald-500"
                        : barber.status === "finishing"
                          ? "bg-amber-500"
                          : "bg-blue-500"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{barber.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {barber.status === "available" ? "Ready for next" : `with ${barber.client}`}
                  </p>
                </div>
                {barber.eta && (
                  <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {barber.eta}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Wait Time Chart */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Clock className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Wait Times Today</h3>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-end gap-2 h-24">
              {waitTimes.map((item) => (
                <div key={item.time} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-sm transition-all hover:from-emerald-400 hover:to-emerald-300"
                    style={{ height: `${(item.avg / 25) * 100}%` }}
                  />
                  <span className="text-[9px] text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 rounded-lg bg-muted/50 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Peak time</span>
              <span className="text-xs font-semibold text-foreground">1 PM - 2 PM</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Quick Stats */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="text-xs text-muted-foreground">Efficiency Rate</p>
              <p className="text-lg font-bold text-foreground">94.2%</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <div>
              <p className="text-xs text-muted-foreground">No-shows Today</p>
              <p className="text-lg font-bold text-foreground">2</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>
    </div>
  )
}
