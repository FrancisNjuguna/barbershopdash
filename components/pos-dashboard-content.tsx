"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingCart,
  Package,
  TrendingUp,
  DollarSign,
  Receipt,
  BarChart3,
  Plus,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Users,
  Clock,
  AlertCircle,
} from "lucide-react"

const quickStats = [
  { label: "Today's Sales", value: "$2,450", subtext: "+12% from yesterday", icon: DollarSign, color: "emerald", trend: "+12%" },
  { label: "Transactions", value: "48", subtext: "completed today", icon: Receipt, color: "blue", trend: "+8" },
  { label: "Products Sold", value: "156", subtext: "items today", icon: ShoppingBag, color: "purple", trend: "+15%" },
  { label: "Avg. Order", value: "$51", subtext: "per transaction", icon: TrendingUp, color: "amber", trend: "+5%" },
]

const recentTransactions = [
  { id: "1", customer: "Michael Johnson", items: 3, total: "$145", time: "2 min ago", status: "completed" },
  { id: "2", customer: "David Williams", items: 2, total: "$89", time: "15 min ago", status: "completed" },
  { id: "3", customer: "Chris Brown", items: 1, total: "$45", time: "28 min ago", status: "completed" },
  { id: "4", customer: "Tyler Smith", items: 4, total: "$198", time: "1 hour ago", status: "completed" },
]

const topProducts = [
  { name: "Premium Hair Pomade", sales: 24, revenue: "$480", stock: 45, lowStock: false },
  { name: "Beard Oil Set", sales: 18, revenue: "$360", stock: 12, lowStock: true },
  { name: "Styling Gel", sales: 15, revenue: "$225", stock: 8, lowStock: true },
  { name: "Hair Shampoo", sales: 12, revenue: "$180", stock: 32, lowStock: false },
]

const lowStockItems = [
  { name: "Beard Oil Set", stock: 12, threshold: 20 },
  { name: "Styling Gel", stock: 8, threshold: 15 },
  { name: "Hair Wax", stock: 5, threshold: 10 },
]

export function POSDashboardContent() {
  const router = useRouter()

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                  <ShoppingCart className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Point of Sale</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Manage sales, products, and inventory</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
                onClick={() => router.push("/pos/reports")}
              >
                <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
                Reports
              </Button>
              <Button
                size="sm"
                onClick={() => router.push("/pos/checkout")}
                className="h-9 px-4 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 font-semibold"
              >
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                New Sale
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4">
            {quickStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 group-hover:from-emerald-500/20 group-hover:to-emerald-600/20 transition-colors">
                      <Icon className="w-5 h-5 text-emerald-600" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-5">
        {/* Recent Transactions */}
        <div className="col-span-5">
          <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

            <CardContent className="relative z-10 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Recent Transactions</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/pos/sales")}
                  className="text-xs h-7"
                >
                  View All <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>

              <div className="space-y-2">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
                        <Receipt className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{transaction.customer}</p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.items} items • {transaction.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-foreground">{transaction.total}</p>
                      <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 text-xs mt-1">
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Products */}
        <div className="col-span-4">
          <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

            <CardContent className="relative z-10 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Top Products</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/pos/products")}
                  className="text-xs h-7"
                >
                  View All <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>

              <div className="space-y-2">
                {topProducts.map((product, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{product.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground">{product.sales} sold</span>
                        <span className="text-xs font-semibold text-emerald-500">{product.revenue}</span>
                      </div>
                    </div>
                    <div className="text-right ml-2">
                      <p className="text-xs text-muted-foreground">Stock</p>
                      <p className={`text-sm font-bold ${product.lowStock ? "text-amber-500" : "text-foreground"}`}>
                        {product.stock}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Low Stock Alert */}
        <div className="col-span-3">
          <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-amber-500/[0.02]" />

            <CardContent className="relative z-10 p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-foreground">Low Stock</h2>
              </div>

              <div className="space-y-2">
                {lowStockItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20"
                  >
                    <p className="text-sm font-semibold text-foreground mb-1">{item.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Stock: {item.stock}</span>
                      <Badge variant="outline" className="bg-amber-500/15 text-amber-500 border-amber-500/30 text-xs">
                        Low
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full mt-4"
                onClick={() => router.push("/pos/inventory")}
              >
                <Package className="w-4 h-4 mr-2" />
                Manage Inventory
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        <Card
          className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 cursor-pointer"
          onClick={() => router.push("/pos/checkout")}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">New Sale</h3>
                <p className="text-xs text-muted-foreground">Process a transaction</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer"
          onClick={() => router.push("/pos/products")}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Products</h3>
                <p className="text-xs text-muted-foreground">Manage catalog</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer"
          onClick={() => router.push("/pos/sales")}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg">
                <Receipt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Sales History</h3>
                <p className="text-xs text-muted-foreground">View transactions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 cursor-pointer"
          onClick={() => router.push("/pos/inventory")}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Inventory</h3>
                <p className="text-xs text-muted-foreground">Stock management</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
