"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Calendar,
  Filter,
  Info,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  UserCheck,
  UserX,
  BarChart3,
  Activity,
  Star,
  Target,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Timer,
  TrendingUp as TrendingUpIcon,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from "recharts"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - replace with real data
const appointmentTrendsData = [
  { date: "9 Nov 2025", total: 28, completed: 26, cancelled: 1, noShow: 1 },
  { date: "12 Nov 2025", total: 32, completed: 30, cancelled: 1, noShow: 1 },
  { date: "15 Nov 2025", total: 30, completed: 27, cancelled: 2, noShow: 1 },
  { date: "18 Nov 2025", total: 35, completed: 34, cancelled: 0, noShow: 1 },
  { date: "21 Nov 2025", total: 38, completed: 36, cancelled: 1, noShow: 1 },
  { date: "24 Nov 2025", total: 42, completed: 41, cancelled: 0, noShow: 1 },
  { date: "27 Nov 2025", total: 40, completed: 37, cancelled: 2, noShow: 1 },
  { date: "30 Nov 2025", total: 45, completed: 44, cancelled: 0, noShow: 1 },
  { date: "3 Dec 2025", total: 43, completed: 41, cancelled: 1, noShow: 1 },
  { date: "8 Dec 2025", total: 46, completed: 45, cancelled: 0, noShow: 1 },
]

const appointmentStatus = [
  { status: "Completed", count: 361, percentage: 92, color: "hsl(var(--chart-2))" },
  { status: "Cancelled", count: 8, percentage: 2, color: "hsl(var(--destructive))" },
  { status: "No Show", count: 10, percentage: 3, color: "hsl(var(--chart-5))" },
  { status: "Pending", count: 8, percentage: 2, color: "hsl(var(--chart-3))" },
  { status: "Rescheduled", count: 5, percentage: 1, color: "hsl(var(--chart-4))" },
]

const peakHours = [
  { hour: "9 AM", bookings: 12, completed: 11, cancelled: 1 },
  { hour: "10 AM", bookings: 18, completed: 17, cancelled: 1 },
  { hour: "11 AM", bookings: 24, completed: 23, cancelled: 1 },
  { hour: "12 PM", bookings: 28, completed: 27, cancelled: 1 },
  { hour: "1 PM", bookings: 32, completed: 31, cancelled: 1 },
  { hour: "2 PM", bookings: 35, completed: 34, cancelled: 1 },
  { hour: "3 PM", bookings: 38, completed: 36, cancelled: 2 },
  { hour: "4 PM", bookings: 42, completed: 41, cancelled: 1 },
  { hour: "5 PM", bookings: 45, completed: 44, cancelled: 1 },
  { hour: "6 PM", bookings: 28, completed: 27, cancelled: 1 },
]

const dayOfWeek = [
  { day: "Monday", bookings: 42, completed: 39, revenue: 4200 },
  { day: "Tuesday", bookings: 48, completed: 45, revenue: 4800 },
  { day: "Wednesday", bookings: 52, completed: 49, revenue: 5200 },
  { day: "Thursday", bookings: 58, completed: 55, revenue: 5800 },
  { day: "Friday", bookings: 68, completed: 65, revenue: 6800 },
  { day: "Saturday", bookings: 82, completed: 78, revenue: 8200 },
  { day: "Sunday", bookings: 28, completed: 26, revenue: 2800 },
]

const serviceBookings = [
  { service: "Haircut", bookings: 186, completed: 177, cancelled: 6, noShow: 3, avgDuration: 35 },
  { service: "Beard Trim", bookings: 124, completed: 120, cancelled: 2, noShow: 2, avgDuration: 20 },
  { service: "Hair Wash & Style", bookings: 68, completed: 64, cancelled: 2, noShow: 2, avgDuration: 45 },
  { service: "Full Service", bookings: 52, completed: 51, cancelled: 0, noShow: 1, avgDuration: 60 },
  { service: "Hair Color", bookings: 18, completed: 16, cancelled: 1, noShow: 1, avgDuration: 90 },
]

const noShowAnalysis = [
  { period: "Week 1", noShows: 12, rate: 3.2 },
  { period: "Week 2", noShows: 10, rate: 2.8 },
  { period: "Week 3", noShows: 8, rate: 2.5 },
  { period: "Week 4", noShows: 9, rate: 2.6 },
  { period: "Week 5", noShows: 7, rate: 2.2 },
  { period: "Week 6", noShows: 6, rate: 2.0 },
  { period: "Week 7", noShows: 5, rate: 1.8 },
  { period: "Week 8", noShows: 4, rate: 1.5 },
]

const cancellationReasons = [
  { reason: "Client Request", count: 28, percentage: 35 },
  { reason: "Emergency", count: 12, percentage: 15 },
  { reason: "Weather", count: 8, percentage: 10 },
  { reason: "Illness", count: 18, percentage: 23 },
  { reason: "Schedule Conflict", count: 10, percentage: 13 },
  { reason: "Other", count: 4, percentage: 5 },
]

const appointmentDuration = [
  { service: "Haircut", avgDuration: 35, minDuration: 25, maxDuration: 45 },
  { service: "Beard Trim", avgDuration: 20, minDuration: 15, maxDuration: 30 },
  { service: "Hair Wash & Style", avgDuration: 45, minDuration: 35, maxDuration: 55 },
  { service: "Full Service", avgDuration: 60, minDuration: 50, maxDuration: 75 },
]

const bookingChannels = [
  { channel: "Online", bookings: 198, percentage: 51, completed: 185 },
  { channel: "Phone", bookings: 68, percentage: 17, completed: 64 },
  { channel: "Walk-in", bookings: 72, percentage: 18, completed: 68 },
  { channel: "App", bookings: 38, percentage: 10, completed: 36 },
  { channel: "Referral", bookings: 14, percentage: 4, completed: 13 },
]

const monthlyTrends = [
  { month: "Jan", bookings: 285, completed: 262, cancelled: 15, noShow: 8 },
  { month: "Feb", bookings: 312, completed: 289, cancelled: 14, noShow: 9 },
  { month: "Mar", bookings: 345, completed: 320, cancelled: 16, noShow: 9 },
  { month: "Apr", bookings: 328, completed: 302, cancelled: 18, noShow: 8 },
  { month: "May", bookings: 368, completed: 342, cancelled: 17, noShow: 9 },
  { month: "Jun", bookings: 392, completed: 365, cancelled: 18, noShow: 9 },
  { month: "Jul", bookings: 385, completed: 358, cancelled: 17, noShow: 10 },
  { month: "Aug", bookings: 412, completed: 384, cancelled: 19, noShow: 9 },
  { month: "Sep", bookings: 428, completed: 398, cancelled: 20, noShow: 10 },
  { month: "Oct", bookings: 452, completed: 421, cancelled: 21, noShow: 10 },
  { month: "Nov", bookings: 468, completed: 435, cancelled: 22, noShow: 11 },
  { month: "Dec", bookings: 490, completed: 456, cancelled: 23, noShow: 11 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl p-3 min-w-[180px]">
        <div className="text-xs font-semibold text-foreground mb-2 pb-1.5 border-b border-border/30">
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Revenue"))
                  ? `$${entry.value.toLocaleString()}`
                  : typeof entry.name === "string" && (entry.name.includes("Duration") || entry.name.includes("Time"))
                  ? `${entry.value} min`
                  : entry.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return null
}

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export function AppointmentTrendsReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")

  const totalAppointments = 392
  const completedAppointments = 361
  const cancelledAppointments = 8
  const noShowCount = 10
  const completionRate = 92.1

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10">
        {/* Header Navigation */}
        <div className="mb-6">
          <button
            onClick={() => router.push("/reports")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>All reports</span>
            <span>•</span>
            <span className="text-foreground">Appointment Trends</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Appointment Trends</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Booking patterns, peak hours, and no-shows</p>
        </div>

        {/* Filters and Date Selection */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 bg-card/50 hover:bg-card transition-colors text-sm font-medium">
              <Calendar className="w-4 h-4" />
              {dateRange}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 bg-card/50 hover:bg-card transition-colors text-sm font-medium">
              Compare to: {comparisonPeriod}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 bg-card/50 hover:bg-card transition-colors text-sm font-medium">
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
          <div className="text-xs text-muted-foreground">
            Data from 15 mins ago
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-5">
          {/* Key Metrics Cards */}
          <div className="col-span-12 grid grid-cols-5 gap-4">
            {[
              { title: "Total Appointments", value: totalAppointments.toLocaleString(), icon: Calendar, change: "0%", trend: "neutral" },
              { title: "Completed", value: completedAppointments.toLocaleString(), icon: CheckCircle, change: "0%", trend: "up", color: "emerald" },
              { title: "Cancelled", value: cancelledAppointments.toLocaleString(), icon: XCircle, change: "0%", trend: "down", color: "red" },
              { title: "No Shows", value: noShowCount.toString(), icon: AlertCircle, change: "0%", trend: "down", color: "amber" },
              { title: "Completion Rate", value: `${completionRate}%`, icon: Target, change: "0%", trend: "up", color: "emerald" },
            ].map((metric, index) => (
              <Card key={index} className={cn(
                "border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all",
                metric.color === "emerald" && "border-emerald-500/20",
                metric.color === "red" && "border-red-500/20",
                metric.color === "amber" && "border-amber-500/20"
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="pb-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
                      {metric.title}
                      <Info className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <metric.icon className={cn(
                      "w-4 h-4",
                      metric.color === "emerald" ? "text-emerald-500" : metric.color === "red" ? "text-red-500" : metric.color === "amber" ? "text-amber-500" : "text-muted-foreground"
                    )} />
                    <div className={cn(
                      "text-xl font-bold",
                      metric.color === "emerald" ? "text-emerald-500" : metric.color === "red" ? "text-red-500" : metric.color === "amber" ? "text-amber-500" : "text-foreground"
                    )}>{metric.value}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {metric.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : metric.trend === "down" ? (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    ) : (
                      <Activity className="w-3 h-3 text-muted-foreground" />
                    )}
                    <span className="text-xs text-muted-foreground">↓↑ {metric.change} vs comp period</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Appointment Trends Over Time */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Appointment trends over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={appointmentTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 5"]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar dataKey="total" fill="hsl(var(--primary))" name="Total" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" fill="hsl(var(--chart-2))" name="Completed" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="cancelled" fill="hsl(var(--destructive))" name="Cancelled" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="noShow" fill="hsl(var(--chart-5))" name="No Show" radius={[4, 4, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Appointment Status */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Appointment status</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={appointmentStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ status, percentage }) => `${status}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {appointmentStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {appointmentStatus.map((status, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: status.color }}
                        />
                        <span className="text-muted-foreground">{status.status}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{status.count}</span>
                        <span className="text-muted-foreground">{status.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Peak Hours */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Peak booking hours</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={peakHours}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="hour"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar dataKey="bookings" fill="hsl(var(--primary))" name="Bookings" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" fill="hsl(var(--chart-2))" name="Completed" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="cancelled" fill="hsl(var(--destructive))" name="Cancelled" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Day of Week */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Bookings by day of week</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <ComposedChart data={dayOfWeek}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar yAxisId="left" dataKey="bookings" fill="hsl(var(--primary))" name="Bookings" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="completed" fill="hsl(var(--chart-2))" name="Completed" radius={[4, 4, 0, 0]} />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      dot={false}
                      name="Revenue ($)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Service Bookings */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Service bookings</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {serviceBookings.map((service, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{service.service}</span>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-xs font-semibold text-emerald-500">{service.completed}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Total: </span>
                        <span className="font-semibold text-foreground">{service.bookings}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cancelled: </span>
                        <span className="font-semibold text-red-500">{service.cancelled}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">No Show: </span>
                        <span className="font-semibold text-amber-500">{service.noShow}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration: </span>
                        <span className="font-semibold text-foreground">{service.avgDuration} min</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* No Show Analysis */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">No show analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={noShowAnalysis}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, 100]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="noShows"
                      fill="hsl(var(--chart-5))"
                      fillOpacity={0.3}
                      stroke="hsl(var(--chart-5))"
                      strokeWidth={2}
                      name="No Shows"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="rate"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      dot={false}
                      name="No Show Rate (%)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Cancellation Reasons */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Cancellation reasons</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {cancellationReasons.map((reason, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{reason.reason}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground">{reason.count}</span>
                        <span className="text-xs text-muted-foreground">{reason.percentage}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${reason.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Appointment Duration */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Appointment duration</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={appointmentDuration}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="service"
                      tick={{ fill: "currentColor", fontSize: 9 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar dataKey="avgDuration" fill="hsl(var(--primary))" name="Avg Duration (min)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="minDuration" fill="hsl(var(--chart-2))" name="Min (min)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="maxDuration" fill="hsl(var(--chart-3))" name="Max (min)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Booking Channels */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Booking channels</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {bookingChannels.map((channel, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{channel.channel}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground">{channel.bookings}</span>
                        <span className="text-xs text-muted-foreground">{channel.percentage}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Completed: {channel.completed}</span>
                      <div className="w-32 bg-muted/30 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${channel.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Monthly Trends */}
          <div className="col-span-12">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Monthly appointment trends</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar dataKey="bookings" fill="hsl(var(--primary))" name="Total Bookings" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" fill="hsl(var(--chart-2))" name="Completed" radius={[4, 4, 0, 0]} />
                    <Line
                      type="monotone"
                      dataKey="cancelled"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      dot={false}
                      name="Cancelled"
                    />
                    <Line
                      type="monotone"
                      dataKey="noShow"
                      stroke="hsl(var(--chart-5))"
                      strokeWidth={2}
                      dot={false}
                      name="No Shows"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
