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
  ShoppingCart,
  CreditCard,
  Users,
  Package,
  X,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  BarChart3,
  LineChart as LineChartIcon,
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
  Cell,
} from "recharts"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - replace with real data
const revenueData = [
  { date: "9 Nov 2025", revenue: 2840, comparison: 2650 },
  { date: "12 Nov 2025", revenue: 3120, comparison: 2890 },
  { date: "15 Nov 2025", revenue: 2980, comparison: 2750 },
  { date: "18 Nov 2025", revenue: 3450, comparison: 3120 },
  { date: "21 Nov 2025", revenue: 3890, comparison: 3480 },
  { date: "24 Nov 2025", revenue: 4250, comparison: 3820 },
  { date: "27 Nov 2025", revenue: 4120, comparison: 3750 },
  { date: "30 Nov 2025", revenue: 4680, comparison: 4250 },
  { date: "3 Dec 2025", revenue: 4520, comparison: 4120 },
  { date: "8 Dec 2025", revenue: 4890, comparison: 4450 },
]

const revenueBreakdown = [
  { category: "Services", amount: 28450 },
  { category: "Service add-ons", amount: 3240 },
  { category: "Products", amount: 1890 },
  { category: "No shows", amount: 0 },
  { category: "Cancellations", amount: 0 },
  { category: "Memberships", amount: 1250 },
  { category: "Shipping", amount: 320 },
]

const channelData = [
  { date: "9 Nov 2025", fresha: 850, bookNow: 620, social: 480, marketing: 420, offline: 470 },
  { date: "11 Nov 2025", fresha: 920, bookNow: 680, social: 520, marketing: 450, offline: 550 },
  { date: "13 Nov 2025", fresha: 880, bookNow: 650, social: 500, marketing: 440, offline: 510 },
  { date: "15 Nov 2025", fresha: 1020, bookNow: 750, social: 580, marketing: 510, offline: 590 },
  { date: "17 Nov 2025", fresha: 1150, bookNow: 840, social: 650, marketing: 580, offline: 670 },
  { date: "19 Nov 2025", fresha: 1280, bookNow: 920, social: 720, marketing: 640, offline: 690 },
  { date: "21 Nov 2025", fresha: 1240, bookNow: 890, social: 700, marketing: 620, offline: 650 },
  { date: "23 Nov 2025", fresha: 1420, bookNow: 1020, social: 800, marketing: 710, offline: 730 },
  { date: "26 Nov 2025", fresha: 1380, bookNow: 980, social: 780, marketing: 690, offline: 690 },
  { date: "29 Nov 2025", fresha: 1480, bookNow: 1080, social: 850, marketing: 750, offline: 730 },
  { date: "1 Dec 2025", fresha: 1520, bookNow: 1100, social: 880, marketing: 780, offline: 740 },
  { date: "3 Dec 2025", fresha: 1450, bookNow: 1050, social: 820, marketing: 720, offline: 680 },
  { date: "5 Dec 2025", fresha: 1580, bookNow: 1150, social: 920, marketing: 810, offline: 760 },
  { date: "8 Dec 2025", fresha: 1620, bookNow: 1180, social: 950, marketing: 840, offline: 800 },
]

const channelBreakdown = [
  { channel: "Fresha marketplace", amount: 18520 },
  { channel: "Book now link", amount: 13320 },
  { channel: "Social", amount: 10480 },
  { channel: "Marketing", amount: 9280 },
  { channel: "Offline", amount: 9950 },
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
                ${entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return null
}

export function RevenueSummaryReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")

  const totalRevenue = revenueBreakdown.reduce((sum, item) => sum + item.amount, 0)
  const totalChannels = channelBreakdown.reduce((sum, item) => sum + item.amount, 0)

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
            <span className="text-foreground">Revenue Summary</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Revenue Summary</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Complete financial overview with profit margins</p>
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
        {/* Total Revenue Card */}
        <div className="col-span-4">
          <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Total revenue</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
                <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                  View report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <TrendingDown className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">↓↑ 0% vs comp period</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              {revenueBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0 hover:bg-muted/20 rounded px-1 -mx-1 transition-colors">
                  <span className="text-sm text-muted-foreground">{item.category}</span>
                  <span className="text-sm font-semibold text-foreground">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Revenue Over Time Chart */}
        <div className="col-span-8">
          <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Total revenue over time</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
                <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                  View report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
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
                    domain={[0, 5000]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }}
                    iconType="circle"
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                    name="9 Nov - 8 Dec 2025"
                  />
                  <Line
                    type="monotone"
                    dataKey="comparison"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="10 Oct - 8 Nov 2025 (Comparison)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Summary Metric Cards */}
        <div className="col-span-12 grid grid-cols-5 gap-4">
          {[
            { title: "Average sale value", value: "$ 0.00", icon: DollarSign },
            { title: "Online sales", value: "$ 0.00", icon: ShoppingCart },
            { title: "Transactions", value: "0", icon: CreditCard },
            { title: "Growth rate", value: "0%", icon: TrendingUp },
            { title: "Profit margin", value: "0%", icon: BarChart3 },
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
                <div className="text-xl font-bold text-foreground mb-1">{metric.value}</div>
                  <div className="flex items-center gap-1">
                  {index === 3 ? (
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-muted-foreground" />
                  )}
                  <span className="text-xs text-muted-foreground">↓↑ {index === 3 ? "+12.5%" : index === 4 ? "+5.2%" : "-2.1%"} vs comp period</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue by Channel */}
        <div className="col-span-6">
          <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Sales by channel</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
                <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                  View report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="text-lg font-bold text-foreground mt-2">${totalChannels.toLocaleString()}</div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              {channelBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-1.5 border-b border-border/20 last:border-0 hover:bg-muted/20 rounded px-1 -mx-1 transition-colors">
                  <span className="text-sm text-muted-foreground">{item.channel}</span>
                  <span className="text-sm font-semibold text-foreground">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Channel Revenue Over Time */}
        <div className="col-span-6">
          <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Revenue by channel over time</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
                <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                  View report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={channelData}>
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
                    domain={[0, 5000]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="fresha"
                    stackId="1"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                    name="Fresha"
                  />
                  <Area
                    type="monotone"
                    dataKey="bookNow"
                    stackId="1"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.6}
                    name="Book Now"
                  />
                  <Area
                    type="monotone"
                    dataKey="social"
                    stackId="1"
                    stroke="hsl(var(--chart-3))"
                    fill="hsl(var(--chart-3))"
                    fillOpacity={0.6}
                    name="Social"
                  />
                  <Area
                    type="monotone"
                    dataKey="marketing"
                    stackId="1"
                    stroke="hsl(var(--chart-4))"
                    fill="hsl(var(--chart-4))"
                    fillOpacity={0.6}
                    name="Marketing"
                  />
                  <Area
                    type="monotone"
                    dataKey="offline"
                    stackId="1"
                    stroke="hsl(var(--chart-5))"
                    fill="hsl(var(--chart-5))"
                    fillOpacity={0.6}
                    name="Offline"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Additional Revenue Metrics */}
        <div className="col-span-12 grid grid-cols-3 gap-5">
          <Card className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Revenue trends</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
                <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                  View report <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "currentColor", fontSize: 9 }}
                    tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                    axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                  />
                  <YAxis
                    tick={{ fill: "currentColor", fontSize: 9 }}
                    tickLine={{ stroke: "currentColor", opacity: 0.2 }}
                    axisLine={{ stroke: "currentColor", opacity: 0.2 }}
                    domain={[0, 5000]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Top revenue sources</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-3">
                {revenueBreakdown.slice(0, 5).map((item, index) => (
                  <div key={index} className="flex items-center justify-between hover:bg-muted/20 rounded px-1 -mx-1 py-1 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm text-muted-foreground">{item.category}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">$ {item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm font-semibold">Revenue projections</CardTitle>
                  <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Next 30 days</div>
                    <div className="text-lg font-bold text-foreground">$42,500</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Next 90 days</div>
                    <div className="text-lg font-bold text-foreground">$128,000</div>
                  </div>
                <div className="pt-2 border-t border-border/20">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <TrendingUp className="w-3 h-3" />
                    Based on current trends
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </div>
  )
}
