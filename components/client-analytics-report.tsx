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
  Users,
  UserPlus,
  RefreshCw,
  Star,
  MapPin,
  Clock,
  Heart,
  ShoppingBag,
  Target,
  Award,
  Crown,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Mail,
  Phone,
  Globe,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - replace with real data
const retentionData = [
  { month: "Jan", rate: 72, comparison: 68 },
  { month: "Feb", rate: 75, comparison: 70 },
  { month: "Mar", rate: 78, comparison: 72 },
  { month: "Apr", rate: 76, comparison: 71 },
  { month: "May", rate: 80, comparison: 74 },
  { month: "Jun", rate: 82, comparison: 76 },
  { month: "Jul", rate: 79, comparison: 73 },
  { month: "Aug", rate: 81, comparison: 75 },
  { month: "Sep", rate: 83, comparison: 77 },
  { month: "Oct", rate: 85, comparison: 79 },
  { month: "Nov", rate: 87, comparison: 81 },
  { month: "Dec", rate: 88, comparison: 82 },
]

const clientGrowthData = [
  { date: "9 Nov 2025", new: 12, returning: 142, total: 154 },
  { date: "12 Nov 2025", new: 15, returning: 148, total: 163 },
  { date: "15 Nov 2025", new: 18, returning: 152, total: 170 },
  { date: "18 Nov 2025", new: 14, returning: 156, total: 170 },
  { date: "21 Nov 2025", new: 20, returning: 162, total: 182 },
  { date: "24 Nov 2025", new: 22, returning: 168, total: 190 },
  { date: "27 Nov 2025", new: 19, returning: 172, total: 191 },
  { date: "30 Nov 2025", new: 24, returning: 178, total: 202 },
  { date: "3 Dec 2025", new: 21, returning: 182, total: 203 },
  { date: "8 Dec 2025", new: 26, returning: 188, total: 214 },
]

const ageDistribution = [
  { age: "18-24", count: 45, percentage: 18 },
  { age: "25-34", count: 98, percentage: 39 },
  { age: "35-44", count: 62, percentage: 25 },
  { age: "45-54", count: 32, percentage: 13 },
  { age: "55+", count: 15, percentage: 6 },
]

const genderDistribution = [
  { gender: "Male", count: 198, percentage: 79, color: "hsl(var(--primary))" },
  { gender: "Female", count: 42, percentage: 17, color: "hsl(var(--chart-2))" },
  { gender: "Other", count: 12, percentage: 5, color: "hsl(var(--chart-3))" },
]

const locationData = [
  { location: "Downtown", clients: 98, percentage: 39 },
  { location: "Suburbs", clients: 72, percentage: 29 },
  { location: "East Side", clients: 45, percentage: 18 },
  { location: "West Side", clients: 28, percentage: 11 },
  { location: "Other", clients: 9, percentage: 4 },
]

const acquisitionChannels = [
  { channel: "Referral", clients: 68, percentage: 27, clv: 1250 },
  { channel: "Social Media", clients: 54, percentage: 21, clv: 980 },
  { channel: "Website", clients: 48, percentage: 19, clv: 1120 },
  { channel: "Walk-in", clients: 42, percentage: 17, clv: 850 },
  { channel: "Advertisement", clients: 28, percentage: 11, clv: 720 },
  { channel: "Other", clients: 12, percentage: 5, clv: 650 },
]

const clientSegments = [
  { segment: "VIP (50+ visits)", count: 12, percentage: 5, revenue: 45600, color: "hsl(var(--primary))" },
  { segment: "Loyal (20-49)", count: 48, percentage: 19, revenue: 38400, color: "hsl(var(--chart-2))" },
  { segment: "Regular (10-19)", count: 64, percentage: 25, revenue: 25600, color: "hsl(var(--chart-3))" },
  { segment: "Occasional (5-9)", count: 78, percentage: 31, revenue: 15600, color: "hsl(var(--chart-4))" },
  { segment: "New (<5)", count: 50, percentage: 20, revenue: 8500, color: "hsl(var(--chart-5))" },
]

const topClients = [
  { name: "Marcus Lee", visits: 24, spent: 1840, clv: 3200, lastVisit: "2 days ago", tier: "Gold" },
  { name: "David Kim", visits: 18, spent: 1520, clv: 2800, lastVisit: "5 days ago", tier: "Silver" },
  { name: "Tyler Rose", visits: 16, spent: 1280, clv: 2400, lastVisit: "1 week ago", tier: "Gold" },
  { name: "Alex Chen", visits: 14, spent: 980, clv: 1800, lastVisit: "3 days ago", tier: "Bronze" },
  { name: "Ryan Park", visits: 12, spent: 840, clv: 1500, lastVisit: "6 days ago", tier: "Silver" },
]

const servicePreferences = [
  { service: "Haircut", bookings: 186, percentage: 42 },
  { service: "Beard Trim", bookings: 124, percentage: 28 },
  { service: "Hair Wash", bookings: 68, percentage: 15 },
  { service: "Styling", bookings: 38, percentage: 9 },
  { service: "Color", bookings: 18, percentage: 4 },
  { service: "Other", bookings: 8, percentage: 2 },
]

const bookingPatterns = [
  { day: "Monday", bookings: 42 },
  { day: "Tuesday", bookings: 48 },
  { day: "Wednesday", bookings: 52 },
  { day: "Thursday", bookings: 58 },
  { day: "Friday", bookings: 68 },
  { day: "Saturday", bookings: 82 },
  { day: "Sunday", bookings: 28 },
]

const engagementMetrics = [
  { metric: "Email Open Rate", value: "68%", change: "+5.2%", icon: Mail },
  { metric: "SMS Response Rate", value: "72%", change: "+3.8%", icon: Phone },
  { metric: "App Usage", value: "84%", change: "+8.5%", icon: Globe },
  { metric: "Review Submission", value: "45%", change: "+12.3%", icon: Star },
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Revenue") || entry.name.includes("CLV") || entry.name.includes("Spent"))
                  ? `$${entry.value.toLocaleString()}`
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

export function ClientAnalyticsReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")

  const totalClients = 252
  const newClients = 185
  const returningClients = 828
  const retentionRate = 87
  const averageCLV = 1050
  const averageVisits = 0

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
            <span className="text-foreground">Client Analytics</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Client Analytics</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Retention rates, demographics, and preferences</p>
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
              { title: "Total Clients", value: totalClients.toLocaleString(), icon: Users, change: "0%", trend: "neutral" },
              { title: "New Clients", value: newClients.toLocaleString(), icon: UserPlus, change: "0%", trend: "up" },
              { title: "Returning Clients", value: returningClients.toLocaleString(), icon: RefreshCw, change: "0%", trend: "up" },
              { title: "Retention Rate", value: `${retentionRate}%`, icon: Target, change: "0%", trend: "neutral" },
              { title: "Avg. CLV", value: `$${averageCLV.toLocaleString()}`, icon: DollarSign, change: "0%", trend: "neutral" },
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
                    <metric.icon className="w-4 h-4 text-muted-foreground" />
                    <div className="text-xl font-bold text-foreground">{metric.value}</div>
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

          {/* Client Growth Over Time */}
          <div className="col-span-8">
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
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={clientGrowthData}>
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
                      domain={[0, "dataMax + 20"]}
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
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Client Segments */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Client segments</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {clientSegments.map((segment, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: segment.color }}
                        />
                        <span className="text-sm text-muted-foreground">{segment.segment}</span>
                      </div>
                      <span className="text-sm font-semibold text-foreground">{segment.count}</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${segment.percentage}%`,
                          backgroundColor: segment.color,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{segment.percentage}%</span>
                      <span>${segment.revenue.toLocaleString()} revenue</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Retention Rate Over Time */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Retention rate over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={retentionData}>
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
                      domain={[0, 100]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={false}
                      name="Retention Rate"
                    />
                    <Line
                      type="monotone"
                      dataKey="comparison"
                      stroke="hsl(var(--muted-foreground))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Comparison Period"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Demographics - Age Distribution */}
          <div className="col-span-3">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Age distribution</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={ageDistribution} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis type="number" tick={{ fill: "currentColor", fontSize: 10 }} />
                    <YAxis dataKey="age" type="category" tick={{ fill: "currentColor", fontSize: 10 }} width={60} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Demographics - Gender Distribution */}
          <div className="col-span-3">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Gender distribution</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={genderDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {genderDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Clients */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Top clients</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-3">
                  {topClients.map((client, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center font-semibold text-sm">
                          {client.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-foreground">{client.name}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-2">
                            <span>{client.visits} visits</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Crown className="w-3 h-3" />
                              {client.tier}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-foreground">${client.spent.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">CLV: ${client.clv.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Acquisition Channels */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Acquisition channels</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="space-y-3">
                  {acquisitionChannels.map((channel, index) => (
                    <div key={index} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{channel.channel}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-foreground">{channel.clients}</span>
                          <span className="text-xs text-muted-foreground">${channel.clv.toLocaleString()} avg CLV</span>
                        </div>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${channel.percentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground">{channel.percentage}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Service Preferences */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Service preferences</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={servicePreferences}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="service"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 20"]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Booking Patterns */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Booking patterns</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={bookingPatterns}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    />
                    <YAxis
                      tick={{ fill: "currentColor", fontSize: 10 }}
                      tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                      axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                      domain={[0, "dataMax + 10"]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="bookings" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Location Distribution */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Location distribution</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {locationData.map((location, index) => (
                  <div key={index} className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0 hover:bg-muted/20 rounded px-1 -mx-1 transition-colors">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{location.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-foreground">{location.clients}</span>
                      <span className="text-xs text-muted-foreground">{location.percentage}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Engagement Metrics */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Engagement metrics</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-4 gap-4">
                  {engagementMetrics.map((metric, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg border border-border/20 bg-gradient-to-br from-card/50 to-card/30 hover:border-primary/30 transition-all"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <metric.icon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{metric.metric}</span>
                      </div>
                      <div className="text-xl font-bold text-foreground mb-1">{metric.value}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <TrendingUp className="w-3 h-3" />
                        {metric.change}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
