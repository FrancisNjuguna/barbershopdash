"use client"

import { Scissors, Package, Crown, Gift, CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const revenueBySource = [
  { name: "Services", value: 28500, percentage: 59, icon: Scissors, color: "#10b981", change: +12 },
  { name: "Products", value: 9800, percentage: 20, icon: Package, color: "#3b82f6", change: +8 },
  { name: "Memberships", value: 6200, percentage: 13, icon: Crown, color: "#8b5cf6", change: +22 },
  { name: "Gift Cards", value: 3794, percentage: 8, icon: Gift, color: "#f97316", change: -3 },
]

const topServices = [
  { name: "Classic Haircut", revenue: 8200, bookings: 164, avgPrice: 50, trend: +15 },
  { name: "Beard Trim & Shape", revenue: 5400, bookings: 135, avgPrice: 40, trend: +22 },
  { name: "Premium Package", revenue: 4800, bookings: 48, avgPrice: 100, trend: +8 },
  { name: "Hot Towel Shave", revenue: 3600, bookings: 90, avgPrice: 40, trend: -5 },
  { name: "Hair Color", revenue: 3200, bookings: 32, avgPrice: 100, trend: +18 },
]

export function RevenueBreakdown() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Revenue by Source */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-2xl" />

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
              <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">Revenue by Source</h4>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueBySource}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {revenueBySource.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, ""]} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex-1 space-y-2">
              {revenueBySource.map((source) => (
                <div
                  key={source.name}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: source.color }} />
                    <source.icon className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">{source.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground">${(source.value / 1000).toFixed(1)}k</span>
                    <span
                      className={`text-[10px] font-semibold flex items-center ${source.change >= 0 ? "text-emerald-500" : "text-red-500"}`}
                    >
                      {source.change >= 0 ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {Math.abs(source.change)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Top Services */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-2xl" />

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
              <Scissors className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">Top Revenue Services</h4>
          </div>

          <div className="space-y-2">
            {topServices.map((service, i) => (
              <div
                key={service.name}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-[10px] font-bold text-white">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{service.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {service.bookings} bookings · ${service.avgPrice} avg
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">${(service.revenue / 1000).toFixed(1)}k</p>
                  <span
                    className={`text-[10px] font-semibold flex items-center justify-end ${service.trend >= 0 ? "text-emerald-500" : "text-red-500"}`}
                  >
                    {service.trend >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(service.trend)}%
                  </span>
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
