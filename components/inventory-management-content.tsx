"use client"

import { useState } from "react"
import { InventoryHeader } from "./inventory-header"
import { InventoryList } from "./inventory-list"
import { StockAdjustmentDialog } from "./stock-adjustment-dialog"
import type { Product } from "./products-management-content"

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Premium Hair Pomade",
    sku: "POM-001",
    category: "Styling Products",
    price: 20.00,
    cost: 12.00,
    stock: 45,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    status: "active",
    tags: ["pomade"],
    taxRate: 8.5,
    description: "",
    createdAt: "",
    updatedAt: "",
    totalSales: 0,
    totalRevenue: 0,
  },
  {
    id: "2",
    name: "Beard Oil Set",
    sku: "BOS-002",
    category: "Beard Care",
    price: 25.00,
    cost: 15.00,
    stock: 12,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    status: "active",
    tags: ["beard"],
    taxRate: 8.5,
    description: "",
    createdAt: "",
    updatedAt: "",
    totalSales: 0,
    totalRevenue: 0,
  },
]

export function InventoryManagementContent() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isAdjustmentDialogOpen, setIsAdjustmentDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "low_stock" | "out_of_stock" | "in_stock">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleStockAdjustment = (productId: string, adjustment: number, reason: string) => {
    setProducts(products.map((p) => {
      if (p.id === productId) {
        const newStock = Math.max(0, p.stock + adjustment)
        return {
          ...p,
          stock: newStock,
          status: newStock === 0 ? "out_of_stock" : p.status === "out_of_stock" ? "active" : p.status,
        }
      }
      return p
    }))
  }

  const filteredProducts = products.filter((product) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "low_stock" && product.stock <= product.lowStockThreshold && product.stock > 0) ||
      (filter === "out_of_stock" && product.stock === 0) ||
      (filter === "in_stock" && product.stock > product.lowStockThreshold)
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <InventoryHeader
        products={products}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <InventoryList
        products={filteredProducts}
        onAdjustStock={(product) => {
          setSelectedProduct(product)
          setIsAdjustmentDialogOpen(true)
        }}
      />

      {selectedProduct && (
        <StockAdjustmentDialog
          open={isAdjustmentDialogOpen}
          onOpenChange={setIsAdjustmentDialogOpen}
          product={selectedProduct}
          onSave={handleStockAdjustment}
          onClose={() => {
            setSelectedProduct(null)
            setIsAdjustmentDialogOpen(false)
          }}
        />
      )}
    </div>
  )
}
