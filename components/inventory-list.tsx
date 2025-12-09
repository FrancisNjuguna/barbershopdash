"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Edit, AlertCircle, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "./products-management-content"
import { cn } from "@/lib/utils"

interface InventoryListProps {
  products: Product[]
  onAdjustStock: (product: Product) => void
}

export function InventoryList({ products, onAdjustStock }: InventoryListProps) {
  return (
    <div className="space-y-3">
      {products.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No products found.</p>
        </Card>
      ) : (
        products.map((product) => {
          const isLowStock = product.stock <= product.lowStockThreshold && product.stock > 0
          const isOutOfStock = product.stock === 0
          const stockPercentage = product.lowStockThreshold > 0
            ? Math.min(100, (product.stock / (product.lowStockThreshold * 2)) * 100)
            : 100

          return (
            <Card
              key={product.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/[0.03] via-transparent to-amber-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center">
                        <Package className="w-6 h-6 text-amber-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-foreground truncate">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.sku}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      {isOutOfStock && (
                        <Badge variant="outline" className="bg-red-500/15 text-red-500 border-red-500/30 text-xs">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Out of Stock
                        </Badge>
                      )}
                      {isLowStock && !isOutOfStock && (
                        <Badge variant="outline" className="bg-amber-500/15 text-amber-500 border-amber-500/30 text-xs">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Low Stock
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {product.category}
                      </Badge>
                    </div>

                    {/* Stock Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">Stock Level</span>
                        <span className={cn(
                          "text-xs font-bold",
                          isOutOfStock ? "text-red-500" : isLowStock ? "text-amber-500" : "text-emerald-500"
                        )}>
                          {product.stock} units
                        </span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full transition-all",
                            isOutOfStock ? "bg-red-500" : isLowStock ? "bg-amber-500" : "bg-emerald-500"
                          )}
                          style={{ width: `${stockPercentage}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-muted-foreground">Threshold: {product.lowStockThreshold}</span>
                        <span className="text-[10px] text-muted-foreground">Value: ${(product.stock * product.cost).toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-muted/30">
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Cost</p>
                        <p className="text-sm font-bold text-foreground">${product.cost.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Price</p>
                        <p className="text-sm font-bold text-foreground">${product.price.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Margin</p>
                        <p className="text-sm font-bold text-emerald-500">
                          {((product.price - product.cost) / product.price * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => onAdjustStock(product)}
                    className="ml-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Adjust
                  </Button>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
