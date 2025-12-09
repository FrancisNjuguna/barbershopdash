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
  Star,
  DollarSign,
  Target,
  Award,
  Trophy,
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  Zap,
  TrendingUp as TrendingUpIcon,
  BarChart3,
  PieChart as PieChartIcon,
  Crown,
  Medal,
  UserCheck,
  Timer,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  ThumbsUp,
  MessageSquare,
  Calendar as CalendarIcon,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - replace with real data
const staffMembers = [
  { id: 1, name: "Marcus Reed", role: "Senior Barber", avatar: "MR", rating: 4.9, clients: 142, revenue: 18400, services: 128, tips: 920, efficiency: 96, attendance: 98, trend: "up" },
  { id: 2, name: "James Wilson", role: "Barber", avatar: "JW", rating: 4.8, clients: 118, revenue: 15200, services: 112, tips: 760, efficiency: 94, attendance: 96, trend: "up" },
  { id: 3, name: "Andre Thomas", role: "Barber", avatar: "AT", rating: 4.7, clients: 98, revenue: 12800, services: 96, tips: 640, efficiency: 98, attendance: 95, trend: "neutral" },
  { id: 4, name: "David Kim", role: "Junior Barber", avatar: "DK", rating: 4.5, clients: 68, revenue: 8400, services: 72, tips: 420, efficiency: 88, attendance: 92, trend: "down" },
  { id: 5, name: "Tyler Rose", role: "Barber", avatar: "TR", rating: 4.6, clients: 84, revenue: 10800, services: 82, tips: 540, efficiency: 92, attendance: 99, trend: "up" },
]

const performanceTrends = [
  { date: "9 Nov 2025", marcus: 92, james: 88, andre: 90, david: 82, tyler: 85 },
  { date: "12 Nov 2025", marcus: 94, james: 90, andre: 92, david: 84, tyler: 87 },
  { date: "15 Nov 2025", marcus: 93, james: 89, andre: 91, david: 83, tyler: 86 },
  { date: "18 Nov 2025", marcus: 96, james: 92, andre: 94, david: 86, tyler: 89 },
  { date: "21 Nov 2025", marcus: 95, james: 91, andre: 93, david: 85, tyler: 88 },
  { date: "24 Nov 2025", marcus: 97, james: 93, andre: 95, david: 87, tyler: 90 },
  { date: "27 Nov 2025", marcus: 96, james: 92, andre: 94, david: 86, tyler: 89 },
  { date: "30 Nov 2025", marcus: 98, james: 94, andre: 96, david: 88, tyler: 92 },
]

const revenueByStaff = [
  { staff: "Marcus Reed", revenue: 18400, services: 128, avgTicket: 144, tips: 920, color: "hsl(var(--primary))" },
  { staff: "James Wilson", revenue: 15200, services: 112, avgTicket: 136, tips: 760, color: "hsl(var(--chart-2))" },
  { staff: "Andre Thomas", revenue: 12800, services: 96, avgTicket: 133, tips: 640, color: "hsl(var(--chart-3))" },
  { staff: "David Kim", revenue: 8400, services: 72, avgTicket: 117, tips: 420, color: "hsl(var(--chart-4))" },
  { staff: "Tyler Rose", revenue: 10800, services: 82, avgTicket: 132, tips: 540, color: "hsl(var(--chart-5))" },
]

const ratingsByStaff = [
  { staff: "Marcus Reed", rating: 4.9, reviews: 142, fiveStar: 128, fourStar: 12, threeStar: 2, twoStar: 0, oneStar: 0 },
  { staff: "James Wilson", rating: 4.8, reviews: 118, fiveStar: 98, fourStar: 18, threeStar: 2, twoStar: 0, oneStar: 0 },
  { staff: "Andre Thomas", rating: 4.7, reviews: 98, fiveStar: 82, fourStar: 14, threeStar: 2, twoStar: 0, oneStar: 0 },
  { staff: "David Kim", rating: 4.5, reviews: 68, fiveStar: 52, fourStar: 14, threeStar: 2, twoStar: 0, oneStar: 0 },
  { staff: "Tyler Rose", rating: 4.6, reviews: 84, fiveStar: 68, fourStar: 14, threeStar: 2, twoStar: 0, oneStar: 0 },
]

const efficiencyMetrics = [
  { staff: "Marcus Reed", avgDuration: 32, onTime: 98, completed: 124, cancelled: 2, efficiency: 96 },
  { staff: "James Wilson", avgDuration: 34, onTime: 96, completed: 108, cancelled: 2, efficiency: 94 },
  { staff: "Andre Thomas", avgDuration: 30, onTime: 99, completed: 92, cancelled: 1, efficiency: 98 },
  { staff: "David Kim", avgDuration: 38, onTime: 88, completed: 68, cancelled: 3, efficiency: 88 },
  { staff: "Tyler Rose", avgDuration: 36, onTime: 95, completed: 78, cancelled: 2, efficiency: 92 },
]

const attendanceData = [
  { staff: "Marcus Reed", present: 28, absent: 0, late: 1, early: 0, attendanceRate: 98 },
  { staff: "James Wilson", present: 27, absent: 1, late: 1, early: 0, attendanceRate: 96 },
  { staff: "Andre Thomas", present: 28, absent: 0, late: 1, early: 0, attendanceRate: 95 },
  { staff: "David Kim", present: 26, absent: 2, late: 1, early: 0, attendanceRate: 92 },
  { staff: "Tyler Rose", present: 29, absent: 0, late: 0, early: 0, attendanceRate: 99 },
]

const clientRetention = [
  { staff: "Marcus Reed", returning: 128, new: 14, retentionRate: 90, totalClients: 142 },
  { staff: "James Wilson", returning: 98, new: 20, retentionRate: 83, totalClients: 118 },
  { staff: "Andre Thomas", returning: 88, new: 10, retentionRate: 90, totalClients: 98 },
  { staff: "David Kim", returning: 52, new: 16, retentionRate: 76, totalClients: 68 },
  { staff: "Tyler Rose", returning: 68, new: 16, retentionRate: 81, totalClients: 84 },
]

const serviceDistribution = [
  { staff: "Marcus Reed", haircuts: 68, beard: 32, styling: 18, color: 8, other: 2 },
  { staff: "James Wilson", haircuts: 58, beard: 28, styling: 16, color: 8, other: 2 },
  { staff: "Andre Thomas", haircuts: 48, beard: 24, styling: 14, color: 6, other: 4 },
  { staff: "David Kim", haircuts: 38, beard: 18, styling: 10, color: 4, other: 2 },
  { staff: "Tyler Rose", haircuts: 42, beard: 20, styling: 12, color: 6, other: 2 },
]

const performanceRadar = [
  { staff: "Marcus Reed", revenue: 95, efficiency: 96, rating: 98, attendance: 98, retention: 90, tips: 92 },
  { staff: "James Wilson", revenue: 78, efficiency: 94, rating: 96, attendance: 96, retention: 83, tips: 76 },
  { staff: "Andre Thomas", revenue: 66, efficiency: 98, rating: 94, attendance: 95, retention: 90, tips: 64 },
]

const monthlyPerformance = [
  { month: "Jan", marcus: 82, james: 78, andre: 80, david: 72, tyler: 75 },
  { month: "Feb", marcus: 85, james: 80, andre: 82, david: 74, tyler: 77 },
  { month: "Mar", marcus: 88, james: 83, andre: 85, david: 76, tyler: 80 },
  { month: "Apr", marcus: 90, james: 85, andre: 87, david: 78, tyler: 82 },
  { month: "May", marcus: 92, james: 87, andre: 89, david: 80, tyler: 84 },
  { month: "Jun", marcus: 94, james: 89, andre: 91, david: 82, tyler: 86 },
]

const topPerformers = [
  { category: "Highest Revenue", staff: "Marcus Reed", value: "$18,400", icon: DollarSign, color: "emerald" },
  { category: "Best Rating", staff: "James Wilson", value: "4.8 ⭐", icon: Star, color: "yellow" },
  { category: "Most Efficient", staff: "Andre Thomas", value: "98%", icon: Zap, color: "blue" },
  { category: "Best Attendance", staff: "Tyler Rose", value: "99%", icon: Calendar, color: "green" },
  { category: "Most Clients", staff: "Marcus Reed", value: "142", icon: Users, color: "purple" },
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Revenue") || entry.name.includes("Tips") || entry.name.includes("Ticket"))
                  ? `$${entry.value.toLocaleString()}`
                  : typeof entry.name === "string" && (entry.name.includes("Rating") || entry.name.includes("Rate") || entry.name.includes("Efficiency") || entry.name.includes("Attendance"))
                  ? `${entry.value}%`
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

export function StaffPerformanceReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null)

  const totalStaff = staffMembers.length
  const totalRevenue = revenueByStaff.reduce((sum, s) => sum + s.revenue, 0)
  const averageRating = staffMembers.reduce((sum, s) => sum + s.rating, 0) / totalStaff
  const totalServices = revenueByStaff.reduce((sum, s) => sum + s.services, 0)
  const averageEfficiency = efficiencyMetrics.reduce((sum, s) => sum + s.efficiency, 0) / totalStaff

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
            <span className="text-foreground">Staff Performance</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Staff Performance</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Individual metrics, ratings, and efficiency</p>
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
              { title: "Total Staff", value: totalStaff.toString(), icon: Users, change: "0%", trend: "neutral" },
              { title: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, change: "0%", trend: "up" },
              { title: "Avg. Rating", value: `${averageRating.toFixed(1)} ⭐`, icon: Star, change: "0%", trend: "up" },
              { title: "Total Services", value: totalServices.toLocaleString(), icon: Target, change: "0%", trend: "up" },
              { title: "Avg. Efficiency", value: `${averageEfficiency.toFixed(1)}%`, icon: Zap, change: "0%", trend: "up" },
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

          {/* Top Performers */}
          <div className="col-span-12">
            <Card className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-semibold">Top Performers</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-5 gap-4">
                  {topPerformers.map((performer, index) => (
                    <div
                      key={index}
                      className={cn(
                        "p-4 rounded-lg border transition-all hover:scale-105",
                        performer.color === "emerald" && "border-emerald-500/30 bg-emerald-500/5",
                        performer.color === "yellow" && "border-yellow-500/30 bg-yellow-500/5",
                        performer.color === "blue" && "border-blue-500/30 bg-blue-500/5",
                        performer.color === "green" && "border-green-500/30 bg-green-500/5",
                        performer.color === "purple" && "border-purple-500/30 bg-purple-500/5"
                      )}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <performer.icon className={cn(
                          "w-4 h-4",
                          performer.color === "emerald" && "text-emerald-500",
                          performer.color === "yellow" && "text-yellow-500",
                          performer.color === "blue" && "text-blue-500",
                          performer.color === "green" && "text-green-500",
                          performer.color === "purple" && "text-purple-500"
                        )} />
                        <span className="text-xs text-muted-foreground">{performer.category}</span>
                      </div>
                      <div className="text-lg font-bold text-foreground mb-1">{performer.staff}</div>
                      <div className="text-sm font-semibold text-muted-foreground">{performer.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Performance Cards */}
          <div className="col-span-12 grid grid-cols-5 gap-4">
            {staffMembers.map((staff, index) => (
              <Card
                key={staff.id}
                className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all cursor-pointer"
                onClick={() => setSelectedStaff(selectedStaff === staff.name ? null : staff.name)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                {index === 0 && (
                  <div className="absolute top-2 right-2">
                    <Crown className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  </div>
                )}
                <CardHeader className="pb-3 relative z-10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center font-bold text-sm">
                      {staff.avatar}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-sm font-semibold">{staff.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">{staff.role}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-bold text-foreground">{staff.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Revenue</span>
                    <span className="text-sm font-bold text-foreground">${staff.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Clients</span>
                    <span className="text-sm font-bold text-foreground">{staff.clients}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Services</span>
                    <span className="text-sm font-bold text-foreground">{staff.services}</span>
                  </div>
                  <div className="pt-2 border-t border-border/20">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Efficiency</span>
                      <div className="flex items-center gap-1">
                        {staff.trend === "up" ? (
                          <TrendingUp className="w-3 h-3 text-emerald-500" />
                        ) : staff.trend === "down" ? (
                          <TrendingDown className="w-3 h-3 text-red-500" />
                        ) : (
                          <Activity className="w-3 h-3 text-muted-foreground" />
                        )}
                        <span className="font-semibold text-foreground">{staff.efficiency}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Performance Trends Over Time */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Performance trends over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceTrends}>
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
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Line type="monotone" dataKey="marcus" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Marcus Reed" />
                    <Line type="monotone" dataKey="james" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} name="James Wilson" />
                    <Line type="monotone" dataKey="andre" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} name="Andre Thomas" />
                    <Line type="monotone" dataKey="david" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={false} name="David Kim" />
                    <Line type="monotone" dataKey="tyler" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={false} name="Tyler Rose" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Revenue by Staff */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Revenue by staff</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueByStaff} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis type="number" tick={{ fill: "currentColor", fontSize: 10 }} />
                    <YAxis dataKey="staff" type="category" tick={{ fill: "currentColor", fontSize: 9 }} width={100} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {revenueByStaff.map((staff, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">${staff.revenue.toLocaleString()}</span>
                        <span className="text-muted-foreground">{staff.services} services</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ratings Comparison */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Ratings comparison</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ratingsByStaff}>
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
                      domain={[0, 5]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                    <Bar dataKey="rating" fill="hsl(var(--primary))" name="Rating" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="reviews" fill="hsl(var(--chart-2))" name="Reviews" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {ratingsByStaff.map((staff, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="font-semibold text-foreground">{staff.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-muted-foreground">({staff.reviews} reviews)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Efficiency Metrics */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Efficiency metrics</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {efficiencyMetrics.map((staff, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-sm font-semibold text-emerald-500">{staff.efficiency}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Duration: </span>
                        <span className="font-semibold text-foreground">{staff.avgDuration} min</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">On Time: </span>
                        <span className="font-semibold text-emerald-500">{staff.onTime}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Completed: </span>
                        <span className="font-semibold text-foreground">{staff.completed}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cancelled: </span>
                        <span className="font-semibold text-red-500">{staff.cancelled}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Attendance Tracking */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Attendance tracking</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={attendanceData}>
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
                    <Bar dataKey="present" fill="hsl(var(--chart-2))" name="Present" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="absent" fill="hsl(var(--destructive))" name="Absent" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="late" fill="hsl(var(--chart-5))" name="Late" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {attendanceData.map((staff, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{staff.attendanceRate}%</span>
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Client Retention */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Client retention</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {clientRetention.map((staff, index) => (
                  <div key={index} className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{staff.staff}</span>
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-sm font-semibold text-emerald-500">{staff.retentionRate}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Returning: </span>
                        <span className="font-semibold text-foreground">{staff.returning}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">New: </span>
                        <span className="font-semibold text-foreground">{staff.new}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total: </span>
                        <span className="font-semibold text-foreground">{staff.totalClients}</span>
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden mt-2">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${staff.retentionRate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Performance Radar Chart */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Performance radar</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={performanceRadar}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="staff" tick={{ fill: "currentColor", fontSize: 10 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "currentColor", fontSize: 9 }} />
                    <Radar name="Revenue" dataKey="revenue" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                    <Radar name="Efficiency" dataKey="efficiency" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} />
                    <Radar name="Rating" dataKey="rating" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.6} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }} iconType="circle" />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Performance */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Monthly performance</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyPerformance}>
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
                    <Area type="monotone" dataKey="marcus" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} name="Marcus Reed" />
                    <Area type="monotone" dataKey="james" stackId="1" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} name="James Wilson" />
                    <Area type="monotone" dataKey="andre" stackId="1" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.6} name="Andre Thomas" />
                    <Area type="monotone" dataKey="david" stackId="1" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.6} name="David Kim" />
                    <Area type="monotone" dataKey="tyler" stackId="1" stroke="hsl(var(--chart-5))" fill="hsl(var(--chart-5))" fillOpacity={0.6} name="Tyler Rose" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
