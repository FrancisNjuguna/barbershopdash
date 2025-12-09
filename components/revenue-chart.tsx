"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  LineChart,
  Legend,
  ReferenceLine,
  Cell,
} from "recharts"
import { useState } from "react"
import {
  TrendingUp,
  BarChart3,
  LineChart as LineChartIcon,
  DollarSign,
  Calendar,
  Users,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Target,
} from "lucide-react"

const data = [
  { name: "Mon", revenue: 2400, appointments: 18, tips: 180, avgTicket: 133, previousWeek: 2100 },
  { name: "Tue", revenue: 3200, appointments: 24, tips: 240, avgTicket: 133, previousWeek: 2800 },
  { name: "Wed", revenue: 2800, appointments: 21, tips: 210, avgTicket: 133, previousWeek: 2500 },
  { name: "Thu", revenue: 3600, appointments: 28, tips: 290, avgTicket: 129, previousWeek: 3100 },
  { name: "Fri", revenue: 4200, appointments: 32, tips: 380, avgTicket: 131, previousWeek: 3800 },
  { name: "Sat", revenue: 5100, appointments: 38, tips: 450, avgTicket: 134, previousWeek: 4300 },
  { name: "Sun", revenue: 1800, appointments: 12, tips: 120, avgTicket: 150, previousWeek: 1600 },
]

const totalRevenue = data.reduce((sum, day) => sum + day.revenue, 0)
const totalAppointments = data.reduce((sum, day) => sum + day.appointments, 0)
const totalTips = data.reduce((sum, day) => sum + day.tips, 0)
const avgRevenue = Math.round(totalRevenue / 7)
const previousWeekTotal = data.reduce((sum, day) => sum + day.previousWeek, 0)
const revenueChange = ((totalRevenue - previousWeekTotal) / previousWeekTotal) * 100

type ChartType = "area" | "bar" | "combo" | "stacked"
type ViewMode = "revenue" | "all"

export function RevenueChart() {
  const [chartType, setChartType] = useState<ChartType>("combo")
  const [viewMode, setViewMode] = useState<ViewMode>("revenue")
  const [activeMetric, setActiveMetric] = useState<string | null>(null)

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dayData = data.find((d) => d.name === label)
      return (
        <div className="bg-background/90 backdrop-blur-xl border border-border/30 rounded-lg shadow-lg p-3 min-w-[180px]">
          <div className="text-xs font-bold text-foreground mb-2 pb-1.5 border-b border-border/20">
            {label}
          </div>
          <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {entry.name}
                  </span>
                </div>
                <span className="text-xs font-bold text-foreground">
                  {entry.name === "Revenue" || entry.name === "Previous Week"
                    ? `$${entry.value.toLocaleString()}`
                    : entry.name === "Avg Ticket"
                    ? `$${entry.value}`
                    : entry.value}
                </span>
              </div>
            ))}
            {dayData && (
              <>
                <div className="pt-1.5 mt-1.5 border-t border-border/20">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">Appointments</span>
                    <span className="font-semibold text-foreground">{dayData.appointments}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] mt-0.5">
                    <span className="text-muted-foreground">Tips</span>
                    <span className="font-semibold text-foreground">${dayData.tips}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] mt-0.5">
                    <span className="text-muted-foreground">Avg Ticket</span>
                    <span className="font-semibold text-foreground">${dayData.avgTicket}</span>
                  </div>
                </div>
                <div className="pt-1.5 mt-1.5 border-t border-border/20">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-muted-foreground">vs Last Week</span>
                    <span
                      className={`font-semibold flex items-center gap-0.5 ${
                        dayData.revenue > dayData.previousWeek
                          ? "text-emerald-500"
                          : "text-red-500"
                      }`}
                    >
                      {dayData.revenue > dayData.previousWeek ? (
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      ) : (
                        <ArrowDownRight className="w-2.5 h-2.5" />
                      )}
                      {Math.abs(
                        ((dayData.revenue - dayData.previousWeek) / dayData.previousWeek) * 100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )
    }
    return null
  }

  const getBarColor = (value: number, maxValue: number) => {
    const ratio = value / maxValue
    if (ratio >= 0.8) return "#10b981"
    if (ratio >= 0.6) return "#34d399"
    if (ratio >= 0.4) return "#6ee7b7"
    return "#a7f3d0"
  }

  const maxRevenue = Math.max(...data.map((d) => d.revenue))

  return (
    <Card className="group relative overflow-hidden bg-background/75 backdrop-blur-xl border border-border/40 h-full shadow-lg shadow-black/10">
      {/* Glassmorphism background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.05] via-transparent to-emerald-500/[0.02]" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-emerald-500/6 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <CardHeader className="relative z-10 pb-3 pt-4 px-5">
        <div className="flex items-start justify-between mb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 backdrop-blur-sm border border-emerald-500/30 shadow-sm">
                <BarChart3 className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <CardTitle className="text-base font-bold tracking-tight">Weekly Revenue Analytics</CardTitle>
                <p className="text-[10px] text-muted-foreground mt-0.5">Performance overview</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          <div className="group relative overflow-hidden rounded-lg border border-emerald-500/15 bg-gradient-to-br from-emerald-500/8 via-emerald-500/4 to-transparent p-2 backdrop-blur-sm hover:border-emerald-500/30 transition-all">
            <div className="flex items-center justify-between mb-0.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
              <div
                className={`flex items-center gap-0.5 text-[9px] font-semibold px-1 py-0.5 rounded ${
                  revenueChange > 0 ? "bg-emerald-500/20 text-emerald-600" : "bg-red-500/20 text-red-600"
                }`}
              >
                {revenueChange > 0 ? (
                  <ArrowUpRight className="w-2.5 h-2.5" />
                ) : (
                  <ArrowDownRight className="w-2.5 h-2.5" />
                )}
                {Math.abs(revenueChange).toFixed(1)}%
              </div>
            </div>
            <div className="text-sm font-bold text-foreground">${totalRevenue.toLocaleString()}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Total Revenue</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-2 backdrop-blur-sm hover:border-emerald-500/25 transition-all">
            <div className="flex items-center justify-between mb-0.5">
              <Calendar className="w-3.5 h-3.5 text-foreground/50" />
            </div>
            <div className="text-sm font-bold text-foreground">{totalAppointments}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Appointments</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-2 backdrop-blur-sm hover:border-emerald-500/25 transition-all">
            <div className="flex items-center justify-between mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-foreground/50" />
            </div>
            <div className="text-sm font-bold text-foreground">${totalTips.toLocaleString()}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Total Tips</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-2 backdrop-blur-sm hover:border-emerald-500/25 transition-all">
            <div className="flex items-center justify-between mb-0.5">
              <Target className="w-3.5 h-3.5 text-foreground/50" />
            </div>
            <div className="text-sm font-bold text-foreground">${avgRevenue}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Daily Average</div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          {/* Chart type selector */}
          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-background/60 border border-border/30 backdrop-blur-sm">
            <button
              onClick={() => setChartType("area")}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                chartType === "area"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              <LineChartIcon className="w-3 h-3" />
              Area
            </button>
            <button
              onClick={() => setChartType("bar")}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                chartType === "bar"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              <BarChart3 className="w-3 h-3" />
              Bar
            </button>
            <button
              onClick={() => setChartType("combo")}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                chartType === "combo"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              <Activity className="w-3 h-3" />
              Combo
            </button>
            <button
              onClick={() => setChartType("stacked")}
              className={`flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                chartType === "stacked"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              <BarChart3 className="w-3 h-3" />
              Stacked
            </button>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <div
              className={`flex items-center gap-1.5 px-2 py-1 rounded border transition-all cursor-pointer backdrop-blur-sm ${
                activeMetric === "revenue"
                  ? "bg-emerald-500/20 border-emerald-500/40"
                  : "bg-background/50 border-border/30 hover:border-emerald-500/35"
              }`}
              onClick={() => setActiveMetric(activeMetric === "revenue" ? null : "revenue")}
            >
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600" />
              <span className="text-[10px] font-medium text-foreground">Revenue</span>
            </div>
            {chartType === "combo" && (
              <div
                className={`flex items-center gap-1.5 px-2 py-1 rounded border transition-all cursor-pointer backdrop-blur-sm ${
                  activeMetric === "previous"
                    ? "bg-blue-500/20 border-blue-500/40"
                    : "bg-background/50 border-border/30 hover:border-blue-500/35"
                }`}
                onClick={() => setActiveMetric(activeMetric === "previous" ? null : "previous")}
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-blue-600" />
                <span className="text-[10px] font-medium text-foreground">Last Week</span>
              </div>
            )}
            {chartType === "stacked" && (
              <>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-background/50 border border-border/30 backdrop-blur-sm">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600" />
                  <span className="text-[10px] font-medium text-foreground">Tips</span>
                </div>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-5 pb-4">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === "area" ? (
              <AreaChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 10 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                    <stop offset="50%" stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="previousGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                  dx={-5}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                  dot={{ fill: "#10b981", r: 4, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="previousWeek"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="url(#previousGradient)"
                  opacity={0.6}
                />
              </AreaChart>
            ) : chartType === "bar" ? (
              <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 10 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                  dx={-5}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(entry.revenue, maxRevenue)} />
                  ))}
                </Bar>
                <ReferenceLine
                  y={avgRevenue}
                  stroke="#71717a"
                  strokeDasharray="3 3"
                  strokeOpacity={0.5}
                  label={{ value: "Avg", position: "right", fill: "#71717a", fontSize: 11 }}
                />
              </BarChart>
            ) : chartType === "combo" ? (
              <ComposedChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 10 }}>
                <defs>
                  <linearGradient id="comboBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#059669" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis
                  yAxisId="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                  dx={-5}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12, fontWeight: 600 }}
                  dx={5}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  yAxisId="left"
                  dataKey="revenue"
                  fill="url(#comboBarGradient)"
                  radius={[8, 8, 0, 0]}
                  name="Revenue"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="appointments"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ fill: "#f59e0b", r: 4, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
                  name="Appointments"
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="previousWeek"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Previous Week"
                />
              </ComposedChart>
            ) : (
              <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 10 }}>
                <defs>
                  <linearGradient id="revenueStackGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="tipsStackGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 10, fontWeight: 500 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                  dx={-5}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" stackId="a" fill="url(#revenueStackGradient)" radius={[0, 0, 0, 0]} name="Revenue" />
                <Bar dataKey="tips" stackId="a" fill="url(#tipsStackGradient)" radius={[8, 8, 0, 0]} name="Tips" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Bottom Stats */}
        <div className="mt-3 pt-3 border-t border-border/30 grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-[10px] text-muted-foreground mb-0.5">Peak Day</div>
            <div className="text-xs font-bold text-foreground">
              {data.reduce((max, day) => (day.revenue > max.revenue ? day : max), data[0]).name}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-muted-foreground mb-0.5">Best Avg Ticket</div>
            <div className="text-xs font-bold text-foreground">
              ${Math.max(...data.map((d) => d.avgTicket))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-muted-foreground mb-0.5">Week Growth</div>
            <div
              className={`text-xs font-bold flex items-center justify-center gap-1 ${
                revenueChange > 0 ? "text-emerald-500" : "text-red-500"
              }`}
            >
              {revenueChange > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {Math.abs(revenueChange).toFixed(1)}%
            </div>
          </div>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
