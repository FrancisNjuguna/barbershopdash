"use client"

import { useState } from "react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts"
import { TrendingUp, Clock, BarChart3, PiIcon as PieIcon, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

const visitorData = [
  { day: "Mon", visitors: 145, bookings: 98, revenue: 4200 },
  { day: "Tue", visitors: 132, bookings: 87, revenue: 3800 },
  { day: "Wed", visitors: 168, bookings: 112, revenue: 5100 },
  { day: "Thu", visitors: 178, bookings: 125, revenue: 5600 },
  { day: "Fri", visitors: 210, bookings: 156, revenue: 7200 },
  { day: "Sat", visitors: 285, bookings: 198, revenue: 9400 },
  { day: "Sun", visitors: 142, bookings: 89, revenue: 3900 },
]

const serviceData = [
  { name: "Fade Cut", value: 324, color: "#10b981" },
  { name: "Beard Trim", value: 186, color: "#3b82f6" },
  { name: "Hot Towel", value: 142, color: "#8b5cf6" },
  { name: "Hair Color", value: 98, color: "#f59e0b" },
  { name: "Kids Cut", value: 76, color: "#ec4899" },
]

const performanceData = [
  { subject: "Quality", A: 92, fullMark: 100 },
  { subject: "Speed", A: 88, fullMark: 100 },
  { subject: "Reviews", A: 95, fullMark: 100 },
  { subject: "Retention", A: 84, fullMark: 100 },
  { subject: "Upsells", A: 76, fullMark: 100 },
  { subject: "Punctuality", A: 97, fullMark: 100 },
]

const hourlyData = [
  { hour: "9AM", clients: 4 },
  { hour: "10AM", clients: 8 },
  { hour: "11AM", clients: 12 },
  { hour: "12PM", clients: 10 },
  { hour: "1PM", clients: 6 },
  { hour: "2PM", clients: 9 },
  { hour: "3PM", clients: 14 },
  { hour: "4PM", clients: 16 },
  { hour: "5PM", clients: 18 },
  { hour: "6PM", clients: 15 },
  { hour: "7PM", clients: 8 },
]

interface AnalyticsChartsProps {
  timeRange: string
}

export function AnalyticsCharts({ timeRange }: AnalyticsChartsProps) {
  const [activeChart, setActiveChart] = useState<"area" | "bar" | "line">("area")

  return (
    <div className="space-y-5">
      {/* Main Traffic Chart */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Traffic & Conversions</h3>
                <p className="text-xs text-muted-foreground">Visitors, bookings, and revenue trends</p>
              </div>
            </div>
            <div className="flex items-center gap-1 border border-border/50 rounded-lg overflow-hidden bg-card/50">
              {[
                { key: "area", icon: Activity },
                { key: "bar", icon: BarChart3 },
                { key: "line", icon: TrendingUp },
              ].map((type) => (
                <button
                  key={type.key}
                  onClick={() => setActiveChart(type.key as "area" | "bar" | "line")}
                  className={cn(
                    "p-2 transition-all",
                    activeChart === type.key
                      ? "bg-emerald-500 text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  <type.icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Visitors</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-xs text-muted-foreground">Bookings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-xs text-muted-foreground">Revenue ($)</span>
            </div>
          </div>

          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              {activeChart === "area" ? (
                <AreaChart data={visitorData}>
                  <defs>
                    <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="bookingsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#visitorsGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="bookings"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#bookingsGradient)"
                  />
                </AreaChart>
              ) : activeChart === "bar" ? (
                <BarChart data={visitorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar dataKey="visitors" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={visitorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: "#10b981", strokeWidth: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="bookings"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", strokeWidth: 2 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      </div>

      {/* Bottom Charts Row */}
      <div className="grid grid-cols-3 gap-5">
        {/* Service Distribution */}
        <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
          <div className="relative z-10 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <PieIcon className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Service Mix</h3>
                <p className="text-[10px] text-muted-foreground">Distribution by type</p>
              </div>
            </div>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={serviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {serviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 space-y-1.5">
              {serviceData.slice(0, 3).map((service) => (
                <div key={service.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: service.color }} />
                    <span className="text-xs text-muted-foreground">{service.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-foreground">{service.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>

        {/* Performance Radar */}
        <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
          <div className="relative z-10 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Activity className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Performance</h3>
                <p className="text-[10px] text-muted-foreground">Multi-dimensional view</p>
              </div>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={performanceData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: "#9ca3af" }} />
                  <PolarRadiusAxis tick={{ fontSize: 8, fill: "#9ca3af" }} />
                  <Radar name="Performance" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>

        {/* Peak Hours */}
        <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
          <div className="relative z-10 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Clock className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Peak Hours</h3>
                <p className="text-[10px] text-muted-foreground">Client traffic by hour</p>
              </div>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} vertical={false} />
                  <XAxis dataKey="hour" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      fontSize: "11px",
                    }}
                  />
                  <Bar dataKey="clients" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>
      </div>
    </div>
  )
}
