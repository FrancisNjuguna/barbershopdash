"use client"

import { Package, Plus, Search, Filter, DollarSign, TrendingUp, AlertCircle, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Product } from "./products-management-content"

interface ProductsHeaderProps {
  products: Product[]
  filter: "all" | "active" | "inactive" | "out_of_stock"
  setFilter: (filter: "all" | "active" | "inactive" | "out_of_stock") => void
  categoryFilter: string
  setCategoryFilter: (category: string) => void
  categories: string[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  onAddClick: () => void
}

export function ProductsHeader({
  products,
  filter,
  setFilter,
  categoryFilter,
  setCategoryFilter,
  categories,
  searchQuery,
  setSearchQuery,
  onAddClick,
}: ProductsHeaderProps) {
  const stats = {
    total: products.length,
    active: products.filter((p) => p.status === "active").length,
    inactive: products.filter((p) => p.status === "inactive").length,
    outOfStock: products.filter((p) => p.status === "out_of_stock").length,
    lowStock: products.filter((p) => p.stock <= p.lowStockThreshold && p.status === "active").length,
    totalValue: products.reduce((sum, p) => sum + (p.stock * p.cost), 0),
    totalRevenue: products.reduce((sum, p) => sum + p.totalRevenue, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/[0.03] via-transparent to-blue-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center shadow-xl shadow-blue-500/30">
              <Package className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Products Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage your product catalog and inventory</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onAddClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add Product
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products by name, SKU, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Products</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="out_of_stock">Out of Stock</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Products</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Revenue</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Box className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Inventory Value</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalValue.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-blue-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Low Stock</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.lowStock}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
    </div>
  )
}
