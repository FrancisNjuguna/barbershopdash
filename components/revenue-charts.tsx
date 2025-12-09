"use client"

import { useState } from "react"
import { BarChart3, TrendingUp } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { cn } from "@/lib/utils"

const revenueData = [
  { name: "Jan", revenue: 32000, profit: 22000, expenses: 10000 },
  { name: "Feb", revenue: 28000, profit: 18500, expenses: 9500 },
  { name: "Mar", revenue: 35000, profit: 24000, expenses: 11000 },
  { name: "Apr", revenue: 42000, profit: 29000, expenses: 13000 },
  { name: "May", revenue: 38000, profit: 26000, expenses: 12000 },
  { name: "Jun", revenue: 45000, profit: 31000, expenses: 14000 },
  { name: "Jul", revenue: 48000, profit: 33000, expenses: 15000 },
  { name: "Aug", revenue: 52000, profit: 36000, expenses: 16000 },
  { name: "Sep", revenue: 46000, profit: 32000, expenses: 14000 },
  { name: "Oct", revenue: 55000, profit: 38000, expenses: 17000 },
  { name: "Nov", revenue: 58000, profit: 40000, expenses: 18000 },
  { name: "Dec", revenue: 48294, profit: 32845, expenses: 15449 },
]

const dailyData = [
  { name: "Mon", revenue: 8200, target: 7500 },
  { name: "Tue", revenue: 9100, target: 7500 },
  { name: "Wed", revenue: 7800, target: 7500 },
  { name: "Thu", revenue: 8900, target: 7500 },
  { name: "Fri", revenue: 11200, target: 7500 },
  { name: "Sat", revenue: 12400, target: 7500 },
  { name: "Sun", revenue: 4500, target: 7500 },
]

interface RevenueChartsProps {
  timeRange: string
}

export function RevenueCharts({ timeRange }: RevenueChartsProps) {
  const [chartType, setChartType] = useState<"area" | "bar" | "line">("area")

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/25">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Revenue Overview</h3>
              <p className="text-xs text-muted-foreground">12-month performance</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-xs text-muted-foreground">Profit</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                <span className="text-xs text-muted-foreground">Expenses</span>
              </div>
            </div>

            <div className="flex items-center border border-border/50 rounded-lg overflow-hidden">
              {(["area", "bar", "line"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setChartType(type)}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-medium uppercase transition-all",
                    chartType === type
                      ? "bg-emerald-500/20 text-emerald-500"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "area" ? (
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.05} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#revenueGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="profit" stroke="#3b82f6" fill="url(#profitGradient)" strokeWidth={2} />
              </AreaChart>
            ) : chartType === "bar" ? (
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.05} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                />
                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.05} />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis
                  tick={{ fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ fill: "#f97316", r: 3 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Weekly Performance */}
        <div className="mt-5 pt-5 border-t border-border/30">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-foreground">This Week vs Target</h4>
            <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              +15.2% above target
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {dailyData.map((day) => {
              const percentage = (day.revenue / day.target) * 100
              const isAboveTarget = day.revenue >= day.target
              return (
                <div key={day.name} className="text-center">
                  <div className="h-24 rounded-lg bg-muted/30 relative overflow-hidden mb-2">
                    <div
                      className={cn(
                        "absolute bottom-0 left-0 right-0 rounded-t-lg transition-all",
                        isAboveTarget
                          ? "bg-gradient-to-t from-emerald-500 to-emerald-400"
                          : "bg-gradient-to-t from-orange-500 to-orange-400",
                      )}
                      style={{ height: `${Math.min(percentage, 100)}%` }}
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 border-t-2 border-dashed border-muted-foreground/30"
                      style={{ bottom: "100%" }}
                    />
                  </div>
                  <p className="text-[10px] font-medium text-muted-foreground">{day.name}</p>
                  <p className={cn("text-xs font-bold", isAboveTarget ? "text-emerald-500" : "text-orange-500")}>
                    ${(day.revenue / 1000).toFixed(1)}k
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
