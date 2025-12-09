"use client"

import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { TrendingUp, DollarSign, Users, Calendar } from "lucide-react"

const bookingData = [
  { day: "Mon", bookings: 45 },
  { day: "Tue", bookings: 52 },
  { day: "Wed", bookings: 48 },
  { day: "Thu", bookings: 61 },
  { day: "Fri", bookings: 73 },
  { day: "Sat", bookings: 89 },
  { day: "Sun", bookings: 34 },
]

const topPerformers = [
  { name: "Classic Fade", bookings: 847, revenue: "$29,645" },
  { name: "Premium Cut", bookings: 623, revenue: "$34,265" },
  { name: "Beard Trim", bookings: 534, revenue: "$13,350" },
]

export function ServicesSidebar({ selectedService }: { selectedService: string | null }) {
  return (
    <div className="space-y-5">
      {/* Weekly Bookings */}
      <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Calendar className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Weekly Bookings</h3>
              <p className="text-xs text-muted-foreground">All services</p>
            </div>
          </div>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bookingData}>
                <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: "10px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "10px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="bookings" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Top Performers */}
      <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />

        <div className="relative z-10 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Top Performers</h3>
              <p className="text-xs text-muted-foreground">This month</p>
            </div>
          </div>

          <div className="space-y-3">
            {topPerformers.map((service, index) => (
              <div
                key={service.name}
                className="p-3 rounded-xl border border-border/30 bg-gradient-to-br from-white/40 via-white/20 to-white/10 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                  <span className="text-xs font-semibold text-foreground">{service.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{service.bookings} bookings</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3 h-3 text-emerald-600" />
                    <span className="text-xs font-semibold text-foreground">{service.revenue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>
    </div>
  )
}
