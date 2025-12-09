"use client"

import { Package, ShoppingCart, BarChart3, Calendar, Truck, Edit2, Trash2, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

const productDetails = {
  id: "1",
  name: "Premium Pomade",
  category: "Hair Products",
  sku: "HP-001",
  barcode: "8901234567890",
  stock: 24,
  minStock: 10,
  maxStock: 50,
  price: 24.99,
  cost: 12.5,
  margin: "50%",
  supplier: "GroomCo Supplies",
  lastOrdered: "Dec 1, 2025",
  lastReceived: "Dec 3, 2025",
  avgUsage: "8/week",
  description: "Professional-grade pomade with strong hold and matte finish. Perfect for classic and modern styles.",
  usageHistory: [
    { month: "Nov", used: 32, ordered: 40 },
    { month: "Oct", used: 28, ordered: 30 },
    { month: "Sep", used: 35, ordered: 40 },
    { month: "Aug", used: 30, ordered: 30 },
  ],
}

interface InventorySidebarProps {
  selectedProduct: string
}

export function InventorySidebar({ selectedProduct }: InventorySidebarProps) {
  return (
    <div className="space-y-4">
      {/* Product Details Card */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 p-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/25">
                P
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{productDetails.name}</h3>
                <p className="text-xs text-muted-foreground">{productDetails.category}</p>
                <p className="text-[10px] text-emerald-500 font-medium mt-0.5">SKU: {productDetails.sku}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-emerald-500/10 hover:text-emerald-500">
                <Edit2 className="w-3.5 h-3.5" />
              </Button>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-red-500/10 hover:text-red-500">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{productDetails.description}</p>

          {/* Stock Adjustment */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/30 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Current Stock</p>
              <p className="text-2xl font-bold text-foreground">{productDetails.stock}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border/50 bg-transparent">
                <Minus className="w-3.5 h-3.5" />
              </Button>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border/50 bg-transparent">
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="p-3 rounded-xl bg-muted/30 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Price</p>
              <p className="text-lg font-bold text-foreground">${productDetails.price}</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Cost</p>
              <p className="text-lg font-bold text-foreground">${productDetails.cost}</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Margin</p>
              <p className="text-lg font-bold text-emerald-500">{productDetails.margin}</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Avg Usage</p>
              <p className="text-lg font-bold text-foreground">{productDetails.avgUsage}</p>
            </div>
          </div>

          {/* Info Rows */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Supplier</span>
              </div>
              <span className="text-xs font-medium text-foreground">{productDetails.supplier}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Last Ordered</span>
              </div>
              <span className="text-xs font-medium text-foreground">{productDetails.lastOrdered}</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
              <div className="flex items-center gap-2">
                <Package className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Last Received</span>
              </div>
              <span className="text-xs font-medium text-foreground">{productDetails.lastReceived}</span>
            </div>
          </div>

          <Button className="w-full h-9 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 font-semibold">
            <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
            Reorder Stock
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Usage History */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
            <BarChart3 className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <h4 className="text-sm font-semibold text-foreground">Usage History</h4>
        </div>

        <div className="space-y-3">
          {productDetails.usageHistory.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-8">{item.month}</span>
              <div className="flex-1 h-5 rounded-full bg-muted/30 overflow-hidden flex">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-l-full"
                  style={{ width: `${(item.used / 50) * 100}%` }}
                />
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-blue-500"
                  style={{ width: `${((item.ordered - item.used) / 50) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-muted-foreground w-16 text-right">
                <span className="text-emerald-500">{item.used}</span>/
                <span className="text-blue-500">{item.ordered}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border/30">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-muted-foreground">Used</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[10px] text-muted-foreground">Ordered</span>
          </div>
        </div>
      </div>
    </div>
  )
}
