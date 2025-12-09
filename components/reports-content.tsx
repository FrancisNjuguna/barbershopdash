"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Receipt,
  Download,
  Calendar,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function ReportsContent() {
  // Mock data - in real app, this would come from API
  const salesData = {
    today: { revenue: 2450, transactions: 48, avgOrder: 51 },
    week: { revenue: 12450, transactions: 245, avgOrder: 50.8 },
    month: { revenue: 48900, transactions: 980, avgOrder: 49.9 },
  }

  const topProducts = [
    { name: "Premium Hair Pomade", sales: 124, revenue: 2480, growth: "+15%" },
    { name: "Beard Oil Set", sales: 89, revenue: 2225, growth: "+8%" },
    { name: "Styling Gel", sales: 67, revenue: 1005, growth: "+12%" },
  ]

  const categoryBreakdown = [
    { category: "Styling Products", revenue: 12450, percentage: 45 },
    { category: "Beard Care", revenue: 8900, percentage: 32 },
    { category: "Hair Care", revenue: 6350, percentage: 23 },
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />

        <div className="relative z-10 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Sales Reports & Analytics</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Comprehensive sales insights and analytics</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Select defaultValue="month">
                <SelectTrigger className="w-[150px]">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Revenue</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${salesData.month.revenue.toLocaleString()}</span>
                <p className="text-xs text-emerald-500 mt-1">+12% from last month</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Transactions</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{salesData.month.transactions}</span>
                <p className="text-xs text-emerald-500 mt-1">+8% from last month</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. Order Value</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${salesData.month.avgOrder.toFixed(2)}</span>
                <p className="text-xs text-emerald-500 mt-1">+5% from last month</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-12 gap-5">
        {/* Top Products */}
        <div className="col-span-6">
          <Card className="h-full">
            <CardContent className="p-5">
              <h2 className="text-lg font-bold mb-4">Top Selling Products</h2>
              <div className="space-y-3">
                {topProducts.map((product, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{product.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground">{product.sales} sold</span>
                        <span className="text-xs font-semibold text-emerald-500">{product.revenue}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {product.growth}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Breakdown */}
        <div className="col-span-6">
          <Card className="h-full">
            <CardContent className="p-5">
              <h2 className="text-lg font-bold mb-4">Revenue by Category</h2>
              <div className="space-y-4">
                {categoryBreakdown.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">{item.category}</span>
                      <span className="text-sm font-bold text-emerald-500">${item.revenue.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.percentage}% of total</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
