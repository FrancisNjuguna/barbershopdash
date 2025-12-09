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
  Timer,
  DollarSign,
  AlertTriangle,
  Target,
  Zap,
  Activity,
  CheckCircle,
  XCircle,
  TrendingUp as TrendingUpIcon,
  BarChart3,
  PieChart as PieChartIcon,
  Clock as ClockIcon,
  Hourglass,
  Calendar as CalendarIcon,
  AlertCircle,
  TrendingDown as TrendingDownIcon,
  DollarSign as DollarSignIcon,
  Users,
  Scissors,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Star,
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
  ReferenceLine,
} from "recharts"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - replace with real data
const serviceDurationData = [
  { date: "9 Nov 2025", scheduled: 980, actual: 1020, difference: 40, revenue: 2840, lostRevenue: 120 },
  { date: "12 Nov 2025", scheduled: 1120, actual: 1080, difference: -40, revenue: 3120, lostRevenue: 0 },
  { date: "15 Nov 2025", scheduled: 1050, actual: 1100, difference: 50, revenue: 2980, lostRevenue: 150 },
  { date: "18 Nov 2025", scheduled: 1225, actual: 1200, difference: -25, revenue: 3450, lostRevenue: 0 },
  { date: "21 Nov 2025", scheduled: 1330, actual: 1360, difference: 30, revenue: 3890, lostRevenue: 90 },
  { date: "24 Nov 2025", scheduled: 1470, actual: 1440, difference: -30, revenue: 4250, lostRevenue: 0 },
  { date: "27 Nov 2025", scheduled: 1400, actual: 1420, difference: 20, revenue: 4120, lostRevenue: 60 },
  { date: "30 Nov 2025", scheduled: 1575, actual: 1540, difference: -35, revenue: 4680, lostRevenue: 0 },
]

const serviceTimeAnalysis = [
  { service: "Haircut", scheduled: 35, actual: 37, avgDifference: 2, efficiency: 95, revenuePerHour: 245, lostRevenue: 280 },
  { service: "Beard Trim", scheduled: 20, actual: 19, avgDifference: -1, efficiency: 105, revenuePerHour: 198, lostRevenue: 0 },
  { service: "Hair Wash & Style", scheduled: 45, actual: 48, avgDifference: 3, efficiency: 94, revenuePerHour: 181, lostRevenue: 320 },
  { service: "Full Service", scheduled: 60, actual: 62, avgDifference: 2, efficiency: 97, revenuePerHour: 173, lostRevenue: 180 },
  { service: "Hair Color", scheduled: 90, actual: 95, avgDifference: 5, efficiency: 95, revenuePerHour: 60, lostRevenue: 450 },
]

const timeWasteAnalysis = [
  { category: "Late Starts", hours: 12, revenue: 2880, percentage: 35, color: "hsl(var(--destructive))" },
  { category: "Overruns", hours: 8, revenue: 1920, percentage: 23, color: "hsl(var(--chart-5))" },
  { category: "Gaps Between Appointments", hours: 6, revenue: 1440, percentage: 17, color: "hsl(var(--chart-3))" },
  { category: "No Shows", hours: 5, revenue: 1200, percentage: 15, color: "hsl(var(--chart-4))" },
  { category: "Early Finishes", hours: 2, revenue: 480, percentage: 6, color: "hsl(var(--chart-2))" },
]

const peakTimeUtilization = [
  { hour: "9 AM", booked: 5, available: 3, utilization: 63, revenue: 600, potential: 960 },
  { hour: "10 AM", booked: 7, available: 1, utilization: 88, revenue: 840, potential: 960 },
  { hour: "11 AM", booked: 8, available: 0, utilization: 100, revenue: 960, potential: 960 },
  { hour: "12 PM", booked: 9, available: 0, utilization: 100, revenue: 1080, potential: 1080 },
  { hour: "1 PM", booked: 10, available: 0, utilization: 100, revenue: 1200, potential: 1200 },
  { hour: "2 PM", booked: 11, available: 0, utilization: 100, revenue: 1320, potential: 1320 },
  { hour: "3 PM", booked: 12, available: 0, utilization: 100, revenue: 1440, potential: 1440 },
  { hour: "4 PM", booked: 13, available: 0, utilization: 100, revenue: 1560, potential: 1560 },
  { hour: "5 PM", booked: 14, available: 0, utilization: 100, revenue: 1680, potential: 1680 },
  { hour: "6 PM", booked: 8, available: 2, utilization: 80, revenue: 960, potential: 1200 },
]

const staffTimeEfficiency = [
  { staff: "Marcus Reed", scheduled: 160, worked: 154, efficiency: 96, revenuePerHour: 119, idleTime: 6, lostRevenue: 714 },
  { staff: "James Wilson", scheduled: 160, worked: 152, efficiency: 95, revenuePerHour: 100, idleTime: 8, lostRevenue: 800 },
  { staff: "Andre Thomas", scheduled: 160, worked: 156, efficiency: 98, revenuePerHour: 82, idleTime: 4, lostRevenue: 328 },
  { staff: "David Kim", scheduled: 160, worked: 142, efficiency: 89, revenuePerHour: 59, idleTime: 18, lostRevenue: 1062 },
  { staff: "Tyler Rose", scheduled: 160, worked: 150, efficiency: 94, revenuePerHour: 72, idleTime: 10, lostRevenue: 720 },
]

const punctualityData = [
  { staff: "Marcus Reed", onTime: 124, late: 2, early: 2, onTimeRate: 97, avgDelay: 2, lostRevenue: 240 },
  { staff: "James Wilson", onTime: 108, late: 2, early: 2, onTimeRate: 96, avgDelay: 3, lostRevenue: 300 },
  { staff: "Andre Thomas", onTime: 92, late: 2, early: 2, onTimeRate: 96, avgDelay: 2, lostRevenue: 180 },
  { staff: "David Kim", onTime: 68, late: 2, early: 2, onTimeRate: 94, avgDelay: 5, lostRevenue: 420 },
  { staff: "Tyler Rose", onTime: 78, late: 2, early: 2, onTimeRate: 95, avgDelay: 4, lostRevenue: 360 },
]

const idleTimeAnalysis = [
  { day: "Monday", idleHours: 8, potentialRevenue: 1920, utilization: 75 },
  { day: "Tuesday", idleHours: 6, potentialRevenue: 1440, utilization: 80 },
  { day: "Wednesday", idleHours: 5, potentialRevenue: 1200, utilization: 83 },
  { day: "Thursday", idleHours: 4, potentialRevenue: 960, utilization: 85 },
  { day: "Friday", idleHours: 3, potentialRevenue: 720, utilization: 88 },
  { day: "Saturday", idleHours: 2, potentialRevenue: 480, utilization: 92 },
  { day: "Sunday", idleHours: 12, potentialRevenue: 2880, utilization: 60 },
]

const timeCostAnalysis = [
  { metric: "Total Scheduled Hours", hours: 800, revenue: 65600, cost: 16000, profit: 49600 },
  { metric: "Actual Worked Hours", hours: 754, revenue: 61800, cost: 15080, profit: 46720 },
  { metric: "Idle Time", hours: 46, revenue: 0, cost: 920, profit: -920 },
  { metric: "Overtime Hours", hours: 12, revenue: 1800, cost: 480, profit: 1320 },
]

const optimizationOpportunities = [
  { opportunity: "Reduce Late Starts", potentialRevenue: 2880, impact: "high", difficulty: "medium" },
  { opportunity: "Optimize Service Duration", potentialRevenue: 1230, impact: "high", difficulty: "low" },
  { opportunity: "Fill Idle Time Slots", potentialRevenue: 9600, impact: "medium", difficulty: "low" },
  { opportunity: "Reduce Appointment Gaps", potentialRevenue: 1440, impact: "medium", difficulty: "medium" },
  { opportunity: "Improve Punctuality", potentialRevenue: 1500, impact: "high", difficulty: "low" },
]

const dailyTimeBreakdown = [
  { day: "Monday", scheduled: 112, actual: 108, idle: 8, overrun: 4, efficiency: 86 },
  { day: "Tuesday", scheduled: 128, actual: 122, idle: 6, overrun: 2, efficiency: 88 },
  { day: "Wednesday", scheduled: 140, actual: 135, idle: 5, overrun: 3, efficiency: 90 },
  { day: "Thursday", scheduled: 156, actual: 152, idle: 4, overrun: 2, efficiency: 92 },
  { day: "Friday", scheduled: 180, actual: 177, idle: 3, overrun: 1, efficiency: 94 },
  { day: "Saturday", scheduled: 220, actual: 218, idle: 2, overrun: 0, efficiency: 96 },
  { day: "Sunday", scheduled: 80, actual: 68, idle: 12, overrun: 0, efficiency: 68 },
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Revenue") || entry.name.includes("Lost") || entry.name.includes("Potential") || entry.name.includes("Cost") || entry.name.includes("Profit"))
                  ? `$${entry.value.toLocaleString()}`
                  : typeof entry.name === "string" && (entry.name.includes("Hours") || entry.name.includes("Time") || entry.name.includes("Duration") || entry.name.includes("Delay") || entry.name.includes("Difference"))
                  ? `${entry.value} min`
                  : typeof entry.name === "string" && (entry.name.includes("Rate") || entry.name.includes("Efficiency") || entry.name.includes("Utilization") || entry.name.includes("%"))
                  ? `${entry.value}%`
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

export function TimeAnalysisReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")

  const totalScheduledHours = 1016
  const totalActualHours = 980
  const totalIdleHours = 40
  const totalLostRevenue = 8320
  const averageEfficiency = 94.4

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
            <span className="text-foreground">Time Analysis</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Time Analysis</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Service duration and scheduling efficiency</p>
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
              { title: "Scheduled Hours", value: `${totalScheduledHours}h`, icon: Clock, change: "0%", trend: "neutral" },
              { title: "Actual Hours", value: `${totalActualHours}h`, icon: Timer, change: "0%", trend: "neutral" },
              { title: "Idle Time", value: `${totalIdleHours}h`, icon: Hourglass, change: "0%", trend: "down", alert: true },
              { title: "Lost Revenue", value: `$${totalLostRevenue.toLocaleString()}`, icon: DollarSign, change: "0%", trend: "down", alert: true },
              { title: "Avg. Efficiency", value: `${averageEfficiency}%`, icon: Zap, change: "0%", trend: "up" },
            ].map((metric, index) => (
              <Card key={index} className={cn(
                "border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all",
                metric.alert && "border-red-500/30"
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="pb-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
                      {metric.title}
                      <Info className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                    </CardTitle>
                    {metric.alert && (
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <metric.icon className={cn(
                      "w-4 h-4",
                      metric.alert ? "text-red-500" : "text-muted-foreground"
                    )} />
                    <div className={cn(
                      "text-xl font-bold",
                      metric.alert ? "text-red-500" : "text-foreground"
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

          {/* Service Duration vs Actual */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Scheduled vs Actual Duration</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={serviceDurationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 100"]}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 100"]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar yAxisId="left" dataKey="scheduled" fill="hsl(var(--primary))" name="Scheduled (min)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="actual" fill="hsl(var(--chart-2))" name="Actual (min)" radius={[4, 4, 0, 0]} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="difference"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      dot={false}
                      name="Difference (min)"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="lostRevenue"
                      stroke="hsl(var(--chart-5))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Lost Revenue ($)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Time Waste Analysis */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group border-red-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-red-500/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <CardTitle className="text-sm font-semibold">Time waste analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {timeWasteAnalysis.map((item, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-muted-foreground">{item.category}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground">{item.hours}h</span>
                        <span className="text-xs font-semibold text-red-500">${item.revenue.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">{item.percentage}% of total waste</div>
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-border/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">Total Lost Revenue</span>
                    <span className="text-lg font-bold text-red-500">${totalLostRevenue.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Service Time Analysis */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Service time analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {serviceTimeAnalysis.map((service, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{service.service}</span>
                      <div className="flex items-center gap-2">
                        {service.avgDifference > 0 ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                        ) : (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                        <span className={cn(
                          "text-sm font-semibold",
                          service.avgDifference > 0 ? "text-red-500" : "text-emerald-500"
                        )}>
                          {service.avgDifference > 0 ? "+" : ""}{service.avgDifference} min
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Scheduled: </span>
                        <span className="font-semibold text-foreground">{service.scheduled} min</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Actual: </span>
                        <span className="font-semibold text-foreground">{service.actual} min</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Efficiency: </span>
                        <span className="font-semibold text-emerald-500">{service.efficiency}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revenue/Hour: </span>
                        <span className="font-semibold text-foreground">${service.revenuePerHour.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Lost: </span>
                        <span className="font-semibold text-red-500">${service.lostRevenue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Peak Time Utilization */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Peak time utilization</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={peakTimeUtilization}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="hour"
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
                    <Bar yAxisId="left" dataKey="booked" fill="hsl(var(--primary))" name="Booked" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="available" fill="hsl(var(--muted-foreground))" fillOpacity={0.3} name="Available" radius={[4, 4, 0, 0]} />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="utilization"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={false}
                      name="Utilization (%)"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="potential"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Potential Revenue ($)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Staff Time Efficiency */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Staff time efficiency</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {staffTimeEfficiency.map((staff, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-sm font-semibold text-emerald-500">{staff.efficiency}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Scheduled: </span>
                        <span className="font-semibold text-foreground">{staff.scheduled}h</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Worked: </span>
                        <span className="font-semibold text-foreground">{staff.worked}h</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Idle: </span>
                        <span className="font-semibold text-red-500">{staff.idleTime}h</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revenue/Hour: </span>
                        <span className="font-semibold text-foreground">${staff.revenuePerHour.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Lost: </span>
                        <span className="font-semibold text-red-500">${staff.lostRevenue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Punctuality Tracking */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Punctuality tracking</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={punctualityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="staff"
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
                    <Bar dataKey="onTime" fill="hsl(var(--chart-2))" name="On Time" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="late" fill="hsl(var(--destructive))" name="Late" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="early" fill="hsl(var(--chart-3))" name="Early" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {punctualityData.map((staff, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "font-semibold",
                          staff.onTimeRate >= 90 ? "text-emerald-500" : staff.onTimeRate >= 70 ? "text-yellow-500" : "text-red-500"
                        )}>
                          {staff.onTimeRate}%
                        </span>
                        {staff.avgDelay > 0 && (
                          <span className="text-red-500">Avg delay: {staff.avgDelay} min</span>
                        )}
                        {staff.lostRevenue > 0 && (
                          <span className="text-red-500">Lost: ${staff.lostRevenue.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Idle Time Analysis */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Idle time analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={idleTimeAnalysis}>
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
                      domain={[0, 100]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="idleHours"
                      fill="hsl(var(--destructive))"
                      fillOpacity={0.3}
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      name="Idle Hours"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="utilization"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={false}
                      name="Utilization (%)"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="potentialRevenue"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Potential Revenue ($)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Time Cost Analysis */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Time cost analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {timeCostAnalysis.map((item, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{item.metric}</span>
                      <span className="text-sm font-semibold text-foreground">{item.hours}h</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Revenue: </span>
                        <span className="font-semibold text-foreground">${item.revenue.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cost: </span>
                        <span className="font-semibold text-foreground">${item.cost.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Profit: </span>
                        <span className={cn(
                          "font-semibold",
                          item.profit > 0 ? "text-emerald-500" : "text-red-500"
                        )}>
                          ${item.profit.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Optimization Opportunities */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group border-emerald-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-emerald-500/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-500" />
                    <CardTitle className="text-sm font-semibold">Optimization opportunities</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {optimizationOpportunities.map((opportunity, index) => (
                  <div
                    key={index}
                    className={cn(
                      "p-3 rounded-lg border transition-colors",
                      opportunity.impact === "high"
                        ? "border-emerald-500/30 bg-emerald-500/5"
                        : "border-blue-500/30 bg-blue-500/5"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{opportunity.opportunity}</span>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "text-xs font-semibold px-2 py-0.5 rounded-full",
                            opportunity.impact === "high"
                              ? "bg-emerald-500/20 text-emerald-500"
                              : "bg-blue-500/20 text-blue-500"
                          )}
                        >
                          {opportunity.impact.toUpperCase()}
                        </span>
                        <span className="text-xs text-muted-foreground">{opportunity.difficulty}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Potential Revenue</span>
                      <span className="text-sm font-bold text-emerald-500">${opportunity.potentialRevenue.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Daily Time Breakdown */}
          <div className="col-span-12">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Daily time breakdown</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={dailyTimeBreakdown}>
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
                      domain={[0, 100]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar yAxisId="left" dataKey="scheduled" fill="hsl(var(--primary))" name="Scheduled (h)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="actual" fill="hsl(var(--chart-2))" name="Actual (h)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="idle" fill="hsl(var(--destructive))" name="Idle (h)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="overrun" fill="hsl(var(--chart-5))" name="Overrun (h)" radius={[4, 4, 0, 0]} />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="efficiency"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      dot={false}
                      name="Efficiency (%)"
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
