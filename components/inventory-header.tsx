"use client"

import { Box, Search, Filter, AlertCircle, Package, TrendingDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Product } from "./products-management-content"

interface InventoryHeaderProps {
  products: Product[]
  filter: "all" | "low_stock" | "out_of_stock" | "in_stock"
  setFilter: (filter: "all" | "low_stock" | "out_of_stock" | "in_stock") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export function InventoryHeader({
  products,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
}: InventoryHeaderProps) {
  const stats = {
    total: products.length,
    lowStock: products.filter((p) => p.stock <= p.lowStockThreshold && p.stock > 0).length,
    outOfStock: products.filter((p) => p.stock === 0).length,
    inStock: products.filter((p) => p.stock > p.lowStockThreshold).length,
    totalValue: products.reduce((sum, p) => sum + (p.stock * p.cost), 0),
    totalItems: products.reduce((sum, p) => sum + p.stock, 0),
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/[0.03] via-transparent to-amber-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center shadow-xl shadow-amber-500/30">
              <Box className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Inventory Management</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Track and manage product stock levels</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Products</SelectItem>
              <SelectItem value="low_stock">Low Stock</SelectItem>
              <SelectItem value="out_of_stock">Out of Stock</SelectItem>
              <SelectItem value="in_stock">In Stock</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Products</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Low Stock</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.lowStock}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Items</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalItems}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-amber-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Inventory Value</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalValue.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </div>
  )
}
