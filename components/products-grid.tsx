"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, DollarSign, Package, TrendingUp, AlertCircle, Image as ImageIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Product } from "./products-management-content"
import { cn } from "@/lib/utils"

interface ProductsGridProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  active: {
    label: "Active",
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  inactive: {
    label: "Inactive",
    className: "bg-muted/50 text-muted-foreground border-border/50",
  },
  out_of_stock: {
    label: "Out of Stock",
    className: "bg-red-500/15 text-red-500 border-red-500/30",
  },
}

export function ProductsGrid({ products, onEdit, onDelete }: ProductsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.length === 0 ? (
        <Card className="p-12 text-center col-span-full">
          <p className="text-muted-foreground">No products found. Add your first product!</p>
        </Card>
      ) : (
        products.map((product) => {
          const status = statusConfig[product.status]
          const isLowStock = product.stock <= product.lowStockThreshold && product.status === "active"
          const profitMargin = ((product.price - product.cost) / product.price * 100).toFixed(1)

          return (
            <Card
              key={product.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-blue-500/[0.02]" />

              <CardContent className="relative z-10 p-0">
                {/* Image */}
                <div className="relative w-full h-48 bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-b border-border/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ImageIcon className="w-16 h-16 text-blue-500/30" />
                  </div>
                  {isLowStock && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-amber-500 text-white border-0">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Low Stock
                      </Badge>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1.5 rounded-lg bg-black/50 hover:bg-black/70 transition-colors">
                          <MoreVertical className="w-4 h-4 text-white" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => onEdit(product)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Product
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => onDelete(product.id)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Product
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-foreground mb-1 line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                      {status.label}
                    </Badge>
                    <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                      {product.category}
                    </Badge>
                  </div>

                  {/* Pricing */}
                  <div className="grid grid-cols-2 gap-2 mb-3 p-2 rounded-lg bg-muted/30">
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Price</p>
                      <p className="text-sm font-bold text-foreground">${product.price.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Cost</p>
                      <p className="text-sm font-semibold text-foreground">${product.cost.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Stock & Sales */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Stock</p>
                        <p className={cn("text-sm font-bold", isLowStock ? "text-amber-500" : "text-foreground")}>
                          {product.stock}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Sales</p>
                        <p className="text-sm font-bold text-foreground">{product.totalSales}</p>
                      </div>
                    </div>
                  </div>

                  {/* Revenue & Margin */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <div>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                      <p className="text-sm font-bold text-emerald-500">${product.totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Margin</p>
                      <p className="text-sm font-bold text-emerald-500">{profitMargin}%</p>
                    </div>
                  </div>

                  {/* SKU */}
                  <div className="mt-2">
                    <p className="text-[10px] text-muted-foreground">SKU: {product.sku}</p>
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
