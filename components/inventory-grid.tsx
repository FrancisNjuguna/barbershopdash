"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Package,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = ["All Products", "Hair Products", "Beard Care", "Styling Tools", "Skincare", "Accessories"]

const products = [
  {
    id: "1",
    name: "Premium Pomade",
    category: "Hair Products",
    sku: "HP-001",
    stock: 24,
    minStock: 10,
    price: 24.99,
    cost: 12.5,
    usage: "+12%",
    image: "P",
  },
  {
    id: "2",
    name: "Beard Oil Classic",
    category: "Beard Care",
    sku: "BC-012",
    stock: 5,
    minStock: 15,
    price: 18.99,
    cost: 8.0,
    usage: "+28%",
    image: "B",
    lowStock: true,
  },
  {
    id: "3",
    name: "Styling Gel Strong",
    category: "Hair Products",
    sku: "HP-023",
    stock: 32,
    minStock: 15,
    price: 16.99,
    cost: 7.5,
    usage: "+5%",
    image: "S",
  },
  {
    id: "4",
    name: "Pro Clipper Blades",
    category: "Styling Tools",
    sku: "ST-045",
    stock: 8,
    minStock: 12,
    price: 34.99,
    cost: 18.0,
    usage: "-3%",
    image: "C",
    lowStock: true,
  },
  {
    id: "5",
    name: "Shampoo Premium",
    category: "Hair Products",
    sku: "HP-034",
    stock: 45,
    minStock: 20,
    price: 22.99,
    cost: 10.0,
    usage: "+18%",
    image: "S",
  },
  {
    id: "6",
    name: "Face Moisturizer",
    category: "Skincare",
    sku: "SK-007",
    stock: 28,
    minStock: 12,
    price: 28.99,
    cost: 14.0,
    usage: "+22%",
    image: "F",
  },
  {
    id: "7",
    name: "Hair Wax Matte",
    category: "Hair Products",
    sku: "HP-056",
    stock: 19,
    minStock: 10,
    price: 19.99,
    cost: 9.0,
    usage: "+8%",
    image: "W",
  },
  {
    id: "8",
    name: "Aftershave Balm",
    category: "Skincare",
    sku: "SK-018",
    stock: 35,
    minStock: 15,
    price: 15.99,
    cost: 6.5,
    usage: "+14%",
    image: "A",
  },
]

interface InventoryGridProps {
  categoryFilter: string
  onCategoryChange: (category: string) => void
  selectedProduct: string
  onSelectProduct: (id: string) => void
}

export function InventoryGrid({
  categoryFilter,
  onCategoryChange,
  selectedProduct,
  onSelectProduct,
}: InventoryGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [search, setSearch] = useState("")

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="p-4 border-b border-border/40">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
                <Package className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Product Inventory</h3>
                <p className="text-xs text-muted-foreground">248 products in stock</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 w-48 pl-9 pr-3 text-xs rounded-lg border border-border/50 bg-muted/30 focus:bg-background focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all"
                />
              </div>
              <Button variant="outline" size="sm" className="h-8 px-2.5 border-border/50 bg-transparent">
                <Filter className="w-3.5 h-3.5" />
              </Button>
              <div className="flex items-center border border-border/50 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-1.5 transition-colors",
                    viewMode === "grid"
                      ? "bg-emerald-500/20 text-emerald-500"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-1.5 transition-colors",
                    viewMode === "list"
                      ? "bg-emerald-500/20 text-emerald-500"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(i === 0 ? "all" : cat.toLowerCase())}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all",
                  (i === 0 && categoryFilter === "all") || categoryFilter === cat.toLowerCase()
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="p-4">
          <div className="grid grid-cols-2 gap-3">
            {products.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product.id)}
                className={cn(
                  "group relative overflow-hidden rounded-xl border p-4 cursor-pointer transition-all duration-300 hover:-translate-y-0.5",
                  selectedProduct === product.id
                    ? "border-emerald-500/50 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 shadow-lg shadow-emerald-500/10"
                    : "border-border/40 bg-gradient-to-br from-muted/30 to-muted/10 hover:border-emerald-500/30 hover:shadow-lg",
                )}
              >
                {product.lowStock && (
                  <div className="absolute top-2 right-2 p-1 rounded-full bg-red-500/20">
                    <AlertTriangle className="w-3 h-3 text-red-500" />
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">
                    {product.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground truncate">{product.name}</h4>
                    <p className="text-xs text-muted-foreground">{product.category}</p>
                    <p className="text-[10px] text-muted-foreground/70 mt-0.5">SKU: {product.sku}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </Button>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="text-center p-2 rounded-lg bg-muted/30">
                    <p className={cn("text-sm font-bold", product.lowStock ? "text-red-500" : "text-foreground")}>
                      {product.stock}
                    </p>
                    <p className="text-[10px] text-muted-foreground">In Stock</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/30">
                    <p className="text-sm font-bold text-foreground">${product.price}</p>
                    <p className="text-[10px] text-muted-foreground">Price</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/30">
                    <p
                      className={cn(
                        "text-sm font-bold flex items-center justify-center gap-0.5",
                        product.usage.startsWith("+") ? "text-emerald-500" : "text-red-500",
                      )}
                    >
                      {product.usage.startsWith("+") ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {product.usage}
                    </p>
                    <p className="text-[10px] text-muted-foreground">Usage</p>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                    <span>Stock Level</span>
                    <span>
                      {product.stock}/{product.minStock * 3}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        product.lowStock
                          ? "bg-gradient-to-r from-red-400 to-red-500"
                          : "bg-gradient-to-r from-emerald-400 to-emerald-500",
                      )}
                      style={{ width: `${Math.min((product.stock / (product.minStock * 3)) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/0 to-transparent group-hover:via-emerald-500/40 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
