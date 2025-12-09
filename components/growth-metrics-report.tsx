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
  DollarSign,
  Users,
  Scissors,
  Target,
  Zap,
  Rocket,
  BarChart3,
  LineChart as LineChartIcon,
  Activity,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp as TrendingUpIcon,
  Sparkles,
  Award,
  Trophy,
  Gauge,
  TrendingDown as TrendingDownIcon,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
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
const revenueGrowthData = [
  { month: "Jan", current: 28500, previous: 26200, growth: 8.8, projection: 29500 },
  { month: "Feb", current: 31200, previous: 28900, growth: 8.0, projection: 32500 },
  { month: "Mar", current: 34500, previous: 31800, growth: 8.5, projection: 35800 },
  { month: "Apr", current: 32800, previous: 30200, growth: 8.6, projection: 34200 },
  { month: "May", current: 36800, previous: 33800, growth: 8.9, projection: 38200 },
  { month: "Jun", current: 39200, previous: 36200, growth: 8.3, projection: 40800 },
  { month: "Jul", current: 38500, previous: 35500, growth: 8.5, projection: 40000 },
  { month: "Aug", current: 41200, previous: 38000, growth: 8.4, projection: 42800 },
  { month: "Sep", current: 42800, previous: 39500, growth: 8.4, projection: 44500 },
  { month: "Oct", current: 45200, previous: 41800, growth: 8.1, projection: 47000 },
  { month: "Nov", current: 46800, previous: 43200, growth: 8.3, projection: 48600 },
  { month: "Dec", current: 48900, previous: 45200, growth: 8.2, projection: 50800 },
]

const clientGrowthData = [
  { month: "Jan", new: 42, returning: 128, total: 170, growth: 5.2 },
  { month: "Feb", new: 48, returning: 135, total: 183, growth: 7.6 },
  { month: "Mar", new: 52, returning: 142, total: 194, growth: 6.0 },
  { month: "Apr", new: 45, returning: 138, total: 183, growth: -5.7 },
  { month: "May", new: 58, returning: 148, total: 206, growth: 12.6 },
  { month: "Jun", new: 62, returning: 155, total: 217, growth: 5.3 },
  { month: "Jul", new: 55, returning: 152, total: 207, growth: -4.6 },
  { month: "Aug", new: 68, returning: 162, total: 230, growth: 11.1 },
  { month: "Sep", new: 72, returning: 168, total: 240, growth: 4.3 },
  { month: "Oct", new: 65, returning: 175, total: 240, growth: 0.0 },
  { month: "Nov", new: 78, returning: 182, total: 260, growth: 8.3 },
  { month: "Dec", new: 82, returning: 188, total: 270, growth: 3.8 },
]

const growthByCategory = [
  { category: "Revenue", current: 46800, previous: 43200, growth: 8.3, color: "hsl(var(--primary))" },
  { category: "Clients", current: 260, previous: 240, growth: 8.3, color: "hsl(var(--chart-2))" },
  { category: "Services", current: 490, previous: 452, growth: 8.4, color: "hsl(var(--chart-3))" },
  { category: "Bookings", current: 386, previous: 356, growth: 8.4, color: "hsl(var(--chart-4))" },
  { category: "Products", current: 189, previous: 175, growth: 8.0, color: "hsl(var(--chart-5))" },
]

const growthByChannel = [
  { channel: "Online", growth: 12.5, revenue: 42350, clients: 198, trend: "up" },
  { channel: "Walk-in", growth: 2.3, revenue: 9950, clients: 68, trend: "neutral" },
  { channel: "Referral", growth: 15.8, revenue: 18520, clients: 92, trend: "up" },
  { channel: "Social Media", growth: 18.2, revenue: 10480, clients: 54, trend: "up" },
  { channel: "Marketing", growth: -3.2, revenue: 9280, clients: 48, trend: "down" },
]

const monthlyGrowthRates = [
  { month: "Jan", revenue: 8.8, clients: 5.2, bookings: 6.5 },
  { month: "Feb", revenue: 8.0, clients: 7.6, bookings: 7.8 },
  { month: "Mar", revenue: 8.5, clients: 6.0, bookings: 7.2 },
  { month: "Apr", revenue: 8.6, clients: -5.7, bookings: -4.2 },
  { month: "May", revenue: 8.9, clients: 12.6, bookings: 11.5 },
  { month: "Jun", revenue: 8.3, clients: 5.3, bookings: 6.8 },
  { month: "Jul", revenue: 8.5, clients: -4.6, bookings: -3.5 },
  { month: "Aug", revenue: 8.4, clients: 11.1, bookings: 10.2 },
  { month: "Sep", revenue: 8.4, clients: 4.3, bookings: 5.5 },
  { month: "Oct", revenue: 8.1, clients: 0.0, bookings: 1.2 },
  { month: "Nov", revenue: 8.3, clients: 8.3, bookings: 9.5 },
  { month: "Dec", revenue: 8.2, clients: 3.8, bookings: 5.2 },
]

const projections = [
  { period: "Next Month", revenue: 50800, clients: 275, bookings: 425, confidence: 92 },
  { period: "Next Quarter", revenue: 152400, clients: 830, bookings: 1280, confidence: 88 },
  { period: "Next 6 Months", revenue: 312000, clients: 1680, bookings: 2580, confidence: 85 },
  { period: "Next Year", revenue: 648000, clients: 3480, bookings: 5360, confidence: 82 },
]

const yearOverYear = [
  { metric: "Revenue", thisYear: 468000, lastYear: 432000, growth: 8.3 },
  { metric: "Clients", thisYear: 2600, lastYear: 2400, growth: 8.3 },
  { metric: "Bookings", thisYear: 4620, lastYear: 4260, growth: 8.5 },
  { metric: "Services", thisYear: 5880, lastYear: 5424, growth: 8.4 },
  { metric: "Products", thisYear: 2268, lastYear: 2100, growth: 8.0 },
]

const growthVelocity = [
  { period: "Week 1", velocity: 2.1, acceleration: 0.3 },
  { period: "Week 2", velocity: 2.4, acceleration: 0.3 },
  { period: "Week 3", velocity: 2.8, acceleration: 0.4 },
  { period: "Week 4", velocity: 3.2, acceleration: 0.4 },
  { period: "Week 5", velocity: 3.5, acceleration: 0.3 },
  { period: "Week 6", velocity: 3.8, acceleration: 0.3 },
  { period: "Week 7", velocity: 4.1, acceleration: 0.3 },
  { period: "Week 8", velocity: 4.5, acceleration: 0.4 },
]

const topGrowthDrivers = [
  { driver: "New Client Acquisition", impact: 35, growth: 12.5, trend: "up" },
  { driver: "Service Expansion", impact: 28, growth: 15.2, trend: "up" },
  { driver: "Price Optimization", impact: 18, growth: 3.5, trend: "neutral" },
  { driver: "Marketing Campaigns", impact: 32, growth: 18.2, trend: "up" },
  { driver: "Client Retention", impact: 42, growth: 8.5, trend: "up" },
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Revenue") || entry.name.includes("Value"))
                  ? `$${entry.value.toLocaleString()}`
                  : typeof entry.name === "string" && (entry.name.includes("Growth") || entry.name.includes("%") || entry.name.includes("Rate"))
                  ? `${entry.value > 0 ? "+" : ""}${entry.value}%`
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

export function GrowthMetricsReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 12 months")
  const [comparisonPeriod, setComparisonPeriod] = useState("Previous 12 months")

  const totalRevenueGrowth = 8.3
  const totalClientGrowth = 8.3
  const averageGrowthRate = 8.4
  const avgGrowthVelocity = 3.2
  const projectionAccuracy = 89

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
            <span className="text-foreground">Growth Metrics</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Growth Metrics</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Month-over-month growth and projections</p>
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
              { title: "Revenue Growth", value: `${totalRevenueGrowth > 0 ? "+" : ""}${totalRevenueGrowth}%`, icon: DollarSign, change: "0%", trend: "up", color: "emerald" },
              { title: "Client Growth", value: `${totalClientGrowth > 0 ? "+" : ""}${totalClientGrowth}%`, icon: Users, change: "0%", trend: "up", color: "blue" },
              { title: "Avg. Growth Rate", value: `${averageGrowthRate > 0 ? "+" : ""}${averageGrowthRate}%`, icon: TrendingUp, change: "0%", trend: "up", color: "primary" },
              { title: "Growth Velocity", value: `${avgGrowthVelocity > 0 ? "+" : ""}${avgGrowthVelocity}%`, icon: Zap, change: "0%", trend: "up", color: "purple" },
              { title: "Projection Accuracy", value: `${projectionAccuracy}%`, icon: Target, change: "0%", trend: "neutral", color: "amber" },
            ].map((metric, index) => (
              <Card key={index} className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all">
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
                      metric.trend === "up" ? "text-emerald-500" : metric.trend === "down" ? "text-red-500" : "text-muted-foreground"
                    )} />
                    <div className={cn(
                      "text-xl font-bold",
                      metric.trend === "up" ? "text-emerald-500" : metric.trend === "down" ? "text-red-500" : "text-foreground"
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

          {/* Revenue Growth Over Time */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Revenue growth over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={revenueGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 5000"]}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, 15]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <ReferenceLine yAxisId="right" y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="current"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      name="Current Period ($)"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="previous"
                      stroke="hsl(var(--muted-foreground))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Previous Period ($)"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="growth"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={false}
                      name="Growth Rate (%)"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="projection"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      dot={false}
                      name="Projection ($)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Growth by Category */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Growth by category</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {growthByCategory.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-sm text-muted-foreground">{category.category}</span>
                      </div>
                      <div className={cn(
                        "text-sm font-semibold flex items-center gap-1",
                        category.growth > 0 ? "text-emerald-500" : category.growth < 0 ? "text-red-500" : "text-foreground"
                      )}>
                        {category.growth > 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : category.growth < 0 ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : null}
                        {category.growth > 0 ? "+" : ""}{category.growth}%
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Current: </span>
                        <span className="font-semibold text-foreground">
                          {category.category === "Revenue" ? `$${category.current.toLocaleString()}` : category.current.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Previous: </span>
                        <span className="font-semibold text-foreground">
                          {category.category === "Revenue" ? `$${category.previous.toLocaleString()}` : category.previous.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          category.growth > 0 ? "bg-emerald-500" : category.growth < 0 ? "bg-red-500" : "bg-muted-foreground"
                        )}
                        style={{ width: `${Math.abs(category.growth)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Client Growth Over Time */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Client growth over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={clientGrowthData}>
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
                    <Area
                      type="monotone"
                      dataKey="new"
                      stackId="1"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.6}
                      name="New Clients"
                    />
                    <Area
                      type="monotone"
                      dataKey="returning"
                      stackId="1"
                      stroke="hsl(var(--chart-2))"
                      fill="hsl(var(--chart-2))"
                      fillOpacity={0.6}
                      name="Returning Clients"
                    />
                    <Line
                      type="monotone"
                      dataKey="growth"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      dot={false}
                      name="Growth Rate (%)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Growth Rates */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Monthly growth rates</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyGrowthRates}>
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
                    <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                    <Bar dataKey="revenue" fill="hsl(var(--primary))" name="Revenue Growth (%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="clients" fill="hsl(var(--chart-2))" name="Client Growth (%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="bookings" fill="hsl(var(--chart-3))" name="Booking Growth (%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Year Over Year Comparison */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Year over year comparison</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {yearOverYear.map((item, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{item.metric}</span>
                      <div className={cn(
                        "text-sm font-semibold flex items-center gap-1",
                        item.growth > 0 ? "text-emerald-500" : item.growth < 0 ? "text-red-500" : "text-foreground"
                      )}>
                        {item.growth > 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : item.growth < 0 ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : null}
                        {item.growth > 0 ? "+" : ""}{item.growth}%
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">This Year: </span>
                        <span className="font-semibold text-foreground">
                          {item.metric === "Revenue" ? `$${item.thisYear.toLocaleString()}` : item.thisYear.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Year: </span>
                        <span className="font-semibold text-foreground">
                          {item.metric === "Revenue" ? `$${item.lastYear.toLocaleString()}` : item.lastYear.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden mt-2">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          item.growth > 0 ? "bg-emerald-500" : item.growth < 0 ? "bg-red-500" : "bg-muted-foreground"
                        )}
                        style={{ width: `${Math.min(Math.abs(item.growth), 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Growth by Channel */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Growth by channel</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {growthByChannel.map((channel, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{channel.channel}</span>
                      <div className={cn(
                        "text-sm font-semibold flex items-center gap-1",
                        channel.trend === "up" ? "text-emerald-500" : channel.trend === "down" ? "text-red-500" : "text-foreground"
                      )}>
                        {channel.trend === "up" ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : channel.trend === "down" ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : (
                          <Activity className="w-3 h-3" />
                        )}
                        {channel.growth > 0 ? "+" : ""}{channel.growth}%
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Revenue: </span>
                        <span className="font-semibold text-foreground">${channel.revenue.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Clients: </span>
                        <span className="font-semibold text-foreground">{channel.clients}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Projections */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Growth projections</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {projections.map((projection, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{projection.period}</span>
                      <div className="flex items-center gap-1">
                        <Target className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{projection.confidence}% confidence</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Revenue: </span>
                        <span className="font-semibold text-foreground">${projection.revenue.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Clients: </span>
                        <span className="font-semibold text-foreground">{projection.clients}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Bookings: </span>
                        <span className="font-semibold text-foreground">{projection.bookings}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Growth Velocity */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Growth velocity & acceleration</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <ComposedChart data={growthVelocity}>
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
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar yAxisId="left" dataKey="velocity" fill="hsl(var(--primary))" name="Velocity (%)" radius={[4, 4, 0, 0]} />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="acceleration"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={false}
                      name="Acceleration (%)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Growth Drivers */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Top growth drivers</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {topGrowthDrivers.map((driver, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{driver.driver}</span>
                      <div className={cn(
                        "text-sm font-semibold flex items-center gap-1",
                        driver.trend === "up" ? "text-emerald-500" : driver.trend === "down" ? "text-red-500" : "text-foreground"
                      )}>
                        {driver.trend === "up" ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : driver.trend === "down" ? (
                          <TrendingDown className="w-3 h-3" />
                        ) : (
                          <Activity className="w-3 h-3" />
                        )}
                        {driver.growth > 0 ? "+" : ""}{driver.growth}%
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Impact: {driver.impact}%</span>
                      <div className="w-32 bg-muted/30 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${Math.min(Math.abs(driver.impact), 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
