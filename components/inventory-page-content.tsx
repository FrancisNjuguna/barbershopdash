"use client"

import { useState } from "react"
import { InventoryHeader } from "./inventory-header"
import { InventoryStats } from "./inventory-stats"
import { InventoryGrid } from "./inventory-grid"
import { InventorySidebar } from "./inventory-sidebar"
import { InventoryAlerts } from "./inventory-alerts"
import type { Product } from "./products-management-content"

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Premium Hair Pomade",
    description: "High-quality styling pomade for all hair types",
    sku: "POM-001",
    category: "Styling Products",
    price: 20.00,
    cost: 12.00,
    stock: 45,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    barcode: "1234567890123",
    status: "active",
    tags: ["pomade", "styling", "premium"],
    taxRate: 8.5,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
    totalSales: 124,
    totalRevenue: 2480,
  },
  {
    id: "2",
    name: "Beard Oil Set",
    description: "Complete beard care set with oil and comb",
    sku: "BOS-002",
    category: "Beard Care",
    price: 25.00,
    cost: 15.00,
    stock: 12,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    barcode: "1234567890124",
    status: "active",
    tags: ["beard", "oil", "grooming"],
    taxRate: 8.5,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
    totalSales: 89,
    totalRevenue: 2225,
  },
  {
    id: "3",
    name: "Styling Gel",
    description: "Strong hold styling gel for textured looks",
    sku: "GEL-003",
    category: "Styling Products",
    price: 15.00,
    cost: 8.00,
    stock: 8,
    lowStockThreshold: 15,
    imageUrl: "/placeholder.jpg",
    barcode: "1234567890125",
    status: "active",
    tags: ["gel", "styling", "hold"],
    taxRate: 8.5,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
    totalSales: 67,
    totalRevenue: 1005,
  },
]

export function InventoryPageContent() {
  const [selectedProduct, setSelectedProduct] = useState<string>("1")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [products] = useState<Product[]>(initialProducts)
  const [filter, setFilter] = useState<"all" | "low_stock" | "out_of_stock" | "in_stock">("all")
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-5">
      <InventoryHeader
        products={products}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <InventoryAlerts />
      <InventoryStats />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-5">
          <InventoryGrid
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
          />
        </div>
        <div className="col-span-4">
          <InventorySidebar selectedProduct={selectedProduct} />
        </div>
      </div>
    </div>
  )
}
