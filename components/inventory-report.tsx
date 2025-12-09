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
  Package,
  AlertTriangle,
  DollarSign,
  ShoppingCart,
  Box,
  Layers,
  Truck,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Zap,
  Target,
  TrendingUp as TrendingUpIcon,
  ArrowUpRight,
  ArrowDownRight,
  PackageCheck,
  PackageX,
  Warehouse,
  ShoppingBag,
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
const inventoryValueData = [
  { date: "9 Nov 2025", value: 12450, incoming: 850, outgoing: 420 },
  { date: "12 Nov 2025", value: 12880, incoming: 920, outgoing: 490 },
  { date: "15 Nov 2025", value: 13310, incoming: 780, outgoing: 350 },
  { date: "18 Nov 2025", value: 13740, incoming: 1050, outgoing: 620 },
  { date: "21 Nov 2025", value: 14170, incoming: 980, outgoing: 550 },
  { date: "24 Nov 2025", value: 13600, incoming: 650, outgoing: 1220 },
  { date: "27 Nov 2025", value: 13030, incoming: 580, outgoing: 1150 },
  { date: "30 Nov 2025", value: 13460, incoming: 1200, outgoing: 770 },
  { date: "3 Dec 2025", value: 13890, incoming: 1100, outgoing: 670 },
  { date: "8 Dec 2025", value: 14320, incoming: 1250, outgoing: 820 },
]

const inventoryCategories = [
  { category: "Hair Products", items: 124, value: 8640, percentage: 38, color: "hsl(var(--primary))" },
  { category: "Beard Care", items: 68, value: 5420, percentage: 24, color: "hsl(var(--chart-2))" },
  { category: "Styling Tools", items: 42, value: 3150, percentage: 14, color: "hsl(var(--chart-3))" },
  { category: "Accessories", items: 38, value: 2280, percentage: 10, color: "hsl(var(--chart-4))" },
  { category: "Supplies", items: 56, value: 3360, percentage: 15, color: "hsl(var(--chart-5))" },
]

const lowStockItems = [
  { item: "Hair Gel Premium", current: 3, min: 12, reorder: 24, value: 480, status: "critical" },
  { item: "Beard Oil Classic", current: 8, min: 15, reorder: 30, value: 450, status: "low" },
  { item: "Styling Comb", current: 2, min: 10, reorder: 20, value: 120, status: "critical" },
  { item: "Hair Spray", current: 9, min: 18, reorder: 36, value: 540, status: "low" },
  { item: "Shampoo Pro", current: 14, min: 20, reorder: 40, value: 560, status: "warning" },
]

const topProducts = [
  { product: "Hair Gel Premium", sold: 68, revenue: 2720, stock: 3, turnover: 12, rating: 4.8 },
  { product: "Beard Oil Classic", sold: 42, revenue: 1680, stock: 8, turnover: 15, rating: 4.9 },
  { product: "Styling Comb", sold: 28, revenue: 560, stock: 2, turnover: 8, rating: 4.7 },
  { product: "Hair Spray", sold: 35, revenue: 1400, stock: 9, turnover: 18, rating: 4.6 },
  { product: "Shampoo Pro", sold: 52, revenue: 2080, stock: 14, turnover: 20, rating: 4.8 },
]

const stockMovement = [
  { date: "9 Nov 2025", incoming: 850, outgoing: 420, net: 430 },
  { date: "12 Nov 2025", incoming: 920, outgoing: 490, net: 430 },
  { date: "15 Nov 2025", incoming: 780, outgoing: 350, net: 430 },
  { date: "18 Nov 2025", incoming: 1050, outgoing: 620, net: 430 },
  { date: "21 Nov 2025", incoming: 980, outgoing: 550, net: 430 },
  { date: "24 Nov 2025", incoming: 650, outgoing: 1220, net: -570 },
  { date: "27 Nov 2025", incoming: 580, outgoing: 1150, net: -570 },
  { date: "30 Nov 2025", incoming: 1200, outgoing: 770, net: 430 },
  { date: "3 Dec 2025", incoming: 1100, outgoing: 670, net: 430 },
  { date: "8 Dec 2025", incoming: 1250, outgoing: 820, net: 430 },
]

const turnoverRates = [
  { category: "Hair Products", turnover: 8.5, days: 43, status: "good" },
  { category: "Beard Care", turnover: 6.2, days: 59, status: "good" },
  { category: "Styling Tools", turnover: 2.8, days: 130, status: "slow" },
  { category: "Accessories", turnover: 5.5, days: 66, status: "good" },
  { category: "Supplies", turnover: 3.2, days: 114, status: "slow" },
]

const suppliers = [
  { supplier: "Beauty Supply Co", items: 68, value: 8640, orders: 12, rating: 4.8, lastOrder: "5 days ago" },
  { supplier: "Professional Tools", items: 42, value: 3150, orders: 8, rating: 4.6, lastOrder: "8 days ago" },
  { supplier: "Premium Brands", items: 38, value: 5420, orders: 6, rating: 4.9, lastOrder: "12 days ago" },
  { supplier: "Local Distributor", items: 56, value: 3360, orders: 15, rating: 4.7, lastOrder: "3 days ago" },
]

const reorderRecommendations = [
  { item: "Hair Gel Premium", current: 3, recommended: 24, cost: 480, priority: "high" },
  { item: "Beard Oil Classic", current: 8, recommended: 30, cost: 450, priority: "high" },
  { item: "Styling Comb", current: 2, recommended: 20, cost: 120, priority: "medium" },
  { item: "Hair Spray", current: 9, recommended: 36, cost: 540, priority: "medium" },
  { item: "Shampoo Pro", current: 14, recommended: 40, cost: 560, priority: "low" },
]

const stockLevels = [
  { item: "Hair Gel Premium", current: 3, max: 50, percentage: 6, status: "critical" },
  { item: "Beard Oil Classic", current: 8, max: 45, percentage: 18, status: "low" },
  { item: "Styling Comb", current: 2, max: 30, percentage: 7, status: "critical" },
  { item: "Hair Spray", current: 9, max: 40, percentage: 23, status: "low" },
  { item: "Shampoo Pro", current: 14, max: 35, percentage: 40, status: "warning" },
  { item: "Conditioner", current: 28, max: 40, percentage: 70, status: "good" },
  { item: "Hair Wax", current: 32, max: 45, percentage: 71, status: "good" },
  { item: "Beard Balm", current: 24, max: 35, percentage: 69, status: "good" },
]

const inventoryAge = [
  { range: "0-30 days", items: 186, value: 12450, percentage: 55 },
  { range: "31-60 days", items: 98, value: 6540, percentage: 29 },
  { range: "61-90 days", items: 42, value: 2800, percentage: 13 },
  { range: "91-180 days", items: 12, value: 800, percentage: 4 },
  { range: "180+ days", items: 4, value: 260, percentage: 1 },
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
                {typeof entry.name === "string" && (entry.name.includes("$") || entry.name.includes("USD") || entry.name.includes("Value") || entry.name.includes("Revenue") || entry.name.includes("Cost"))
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

export function InventoryReport() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("Last 30 days")
  const [comparisonPeriod, setComparisonPeriod] = useState("10 Oct - 8 Nov 2025")

  const totalItems = 328
  const totalValue = 22850
  const lowStockCount = 5
  const averageTurnover = 5.2
  const reorderValue = 2150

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
            <span className="text-foreground">Inventory Report</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">Inventory Report</h1>
              <button className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors">
                <Star className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Stock levels, usage patterns, and reorder alerts</p>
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
              { title: "Total Items", value: totalItems.toLocaleString(), icon: Package, change: "0%", trend: "neutral" },
              { title: "Inventory Value", value: `$${totalValue.toLocaleString()}`, icon: DollarSign, change: "0%", trend: "neutral" },
              { title: "Low Stock Alerts", value: lowStockCount.toString(), icon: AlertTriangle, change: "0%", trend: "down", alert: true },
              { title: "Avg. Turnover", value: `${averageTurnover} days`, icon: RefreshCw, change: "0%", trend: "neutral" },
              { title: "Reorder Value", value: `$${reorderValue.toLocaleString()}`, icon: ShoppingCart, change: "0%", trend: "neutral" },
            ].map((metric, index) => (
              <Card key={index} className={cn(
                "border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/30 transition-all",
                metric.alert && "border-amber-500/30"
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="pb-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
                      {metric.title}
                      <Info className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                    </CardTitle>
                    {metric.alert && (
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex items-center gap-2 mb-1">
                    <metric.icon className={cn(
                      "w-4 h-4",
                      metric.alert ? "text-amber-500" : "text-muted-foreground"
                    )} />
                    <div className={cn(
                      "text-xl font-bold",
                      metric.alert ? "text-amber-500" : "text-foreground"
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

          {/* Inventory Value Over Time */}
          <div className="col-span-8">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Inventory value over time</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={inventoryValueData}>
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
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="value"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      name="Inventory Value ($)"
                    />
                    <Bar
                      yAxisId="right"
                      dataKey="incoming"
                      fill="hsl(var(--chart-2))"
                      name="Incoming"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      yAxisId="right"
                      dataKey="outgoing"
                      fill="hsl(var(--destructive))"
                      name="Outgoing"
                      radius={[4, 4, 0, 0]}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Low Stock Alerts */}
          <div className="col-span-4">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group border-amber-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-500/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      Low stock alerts
                    </CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {lowStockItems.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "p-3 rounded-lg border transition-colors",
                      item.status === "critical"
                        ? "border-red-500/30 bg-red-500/5"
                        : item.status === "low"
                        ? "border-amber-500/30 bg-amber-500/5"
                        : "border-yellow-500/30 bg-yellow-500/5"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{item.item}</span>
                      {item.status === "critical" && (
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Current: </span>
                        <span className="font-semibold text-foreground">{item.current}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Min: </span>
                        <span className="font-semibold text-foreground">{item.min}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Reorder: </span>
                        <span className="font-semibold text-foreground">{item.reorder}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Value: </span>
                        <span className="font-semibold text-foreground">${item.value.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Inventory Categories */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Inventory categories</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={inventoryCategories}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, percentage }) => `${category}: ${percentage}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="items"
                    >
                      {inventoryCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {inventoryCategories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-muted-foreground">{category.category}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{category.items} items</span>
                        <span className="text-muted-foreground">${category.value.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stock Movement */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Stock movement</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={stockMovement}>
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
                    <Area
                      type="monotone"
                      dataKey="incoming"
                      stackId="1"
                      stroke="hsl(var(--chart-2))"
                      fill="hsl(var(--chart-2))"
                      fillOpacity={0.6}
                      name="Incoming"
                    />
                    <Area
                      type="monotone"
                      dataKey="outgoing"
                      stackId="2"
                      stroke="hsl(var(--destructive))"
                      fill="hsl(var(--destructive))"
                      fillOpacity={0.6}
                      name="Outgoing"
                    />
                    <Line
                      type="monotone"
                      dataKey="net"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={false}
                      name="Net Movement"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Top Products */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Top products</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {topProducts.map((product, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{product.product}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs font-semibold text-foreground">{product.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Sold: </span>
                        <span className="font-semibold text-foreground">{product.sold}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revenue: </span>
                        <span className="font-semibold text-foreground">${product.revenue.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Stock: </span>
                        <span className="font-semibold text-foreground">{product.stock}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Turnover: </span>
                        <span className="font-semibold text-foreground">{product.turnover} days</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Turnover Rates */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Inventory turnover rates</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={turnoverRates}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="category"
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
                    <Bar
                      dataKey="turnover"
                      fill="hsl(var(--primary))"
                      name="Turnover Rate"
                      radius={[4, 4, 0, 0]}
                    >
                      {turnoverRates.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.status === "good"
                              ? "hsl(var(--chart-2))"
                              : entry.status === "slow"
                              ? "hsl(var(--destructive))"
                              : "hsl(var(--primary))"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {turnoverRates.map((category, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{category.category}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{category.turnover}x</span>
                        <span className="text-muted-foreground">{category.days} days</span>
                        <div
                          className={cn(
                            "w-2 h-2 rounded-full",
                            category.status === "good"
                              ? "bg-emerald-500"
                              : category.status === "slow"
                              ? "bg-red-500"
                              : "bg-yellow-500"
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reorder Recommendations */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Reorder recommendations</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {reorderRecommendations.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "p-3 rounded-lg border transition-colors",
                      item.priority === "high"
                        ? "border-red-500/30 bg-red-500/5"
                        : item.priority === "medium"
                        ? "border-amber-500/30 bg-amber-500/5"
                        : "border-blue-500/30 bg-blue-500/5"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{item.item}</span>
                      <span
                        className={cn(
                          "text-xs font-semibold px-2 py-0.5 rounded-full",
                          item.priority === "high"
                            ? "bg-red-500/20 text-red-500"
                            : item.priority === "medium"
                            ? "bg-amber-500/20 text-amber-500"
                            : "bg-blue-500/20 text-blue-500"
                        )}
                      >
                        {item.priority.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Current: </span>
                        <span className="font-semibold text-foreground">{item.current}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Recommended: </span>
                        <span className="font-semibold text-foreground">{item.recommended}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Cost: </span>
                        <span className="font-semibold text-foreground">${item.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Stock Levels */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Stock levels</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {stockLevels.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">{item.item}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{item.current} / {item.max}</span>
                        {item.status === "critical" && (
                          <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                        )}
                        {item.status === "low" && (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                        )}
                        {item.status === "warning" && (
                          <AlertTriangle className="w-3.5 h-3.5 text-yellow-500" />
                        )}
                        {item.status === "good" && (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          item.status === "critical"
                            ? "bg-red-500"
                            : item.status === "low"
                            ? "bg-amber-500"
                            : item.status === "warning"
                            ? "bg-yellow-500"
                            : "bg-emerald-500"
                        )}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">{item.percentage}% of max capacity</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Suppliers */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Suppliers</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View all <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative z-10">
                {suppliers.map((supplier, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border border-border/20 hover:bg-muted/20 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{supplier.supplier}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs font-semibold text-foreground">{supplier.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Items: </span>
                        <span className="font-semibold text-foreground">{supplier.items}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Value: </span>
                        <span className="font-semibold text-foreground">${supplier.value.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Orders: </span>
                        <span className="font-semibold text-foreground">{supplier.orders}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last: </span>
                        <span className="font-semibold text-foreground">{supplier.lastOrder}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Inventory Age */}
          <div className="col-span-6">
            <Card className="h-full border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/2 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">Inventory age analysis</CardTitle>
                    <Info className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors cursor-help" />
                  </div>
                  <a href="#" className="text-xs text-primary hover:underline flex items-center gap-1 transition-colors">
                    View report <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={inventoryAge}>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                    <XAxis
                      dataKey="range"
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
                    <Bar dataKey="items" fill="hsl(var(--primary))" name="Items" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="value" fill="hsl(var(--chart-2))" name="Value ($)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {inventoryAge.map((range, index) => (
                    <div key={index} className="flex items-center justify-between text-xs p-2 rounded-lg bg-muted/20">
                      <span className="text-muted-foreground">{range.range}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-foreground">{range.items} items</span>
                        <span className="text-muted-foreground">${range.value.toLocaleString()}</span>
                        <span className="text-muted-foreground">({range.percentage}%)</span>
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
