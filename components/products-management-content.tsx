"use client"

import { useState } from "react"
import { ProductsHeader } from "./products-header"
import { ProductsGrid } from "./products-grid"
import { AddProductDialog } from "./add-product-dialog"

export type Product = {
  id: string
  name: string
  description: string
  sku: string
  category: string
  price: number
  cost: number
  stock: number
  lowStockThreshold: number
  imageUrl: string
  barcode?: string
  status: "active" | "inactive" | "out_of_stock"
  tags: string[]
  taxRate: number
  createdAt: string
  updatedAt: string
  totalSales: number
  totalRevenue: number
}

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

export function ProductsManagementContent() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "active" | "inactive" | "out_of_stock">("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddProduct = (newProduct: Omit<Product, "id" | "createdAt" | "updatedAt" | "totalSales" | "totalRevenue">) => {
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      totalSales: 0,
      totalRevenue: 0,
    }
    setProducts([...products, product])
  }

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(products.map((p) => (p.id === updatedProduct.id ? { ...updatedProduct, updatedAt: new Date().toISOString() } : p)))
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const filteredProducts = products.filter((product) => {
    const matchesFilter = filter === "all" || product.status === filter
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesCategory && matchesSearch
  })

  const categories = Array.from(new Set(products.map((p) => p.category)))

  return (
    <div className="space-y-5">
      <ProductsHeader
        products={products}
        filter={filter}
        setFilter={setFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddClick={() => {
          setSelectedProduct(null)
          setIsAddDialogOpen(true)
        }}
      />
      <ProductsGrid
        products={filteredProducts}
        onEdit={(product) => {
          setSelectedProduct(product)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteProduct}
      />

      <AddProductDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        product={selectedProduct}
        categories={categories}
        onSave={selectedProduct ? handleUpdateProduct : handleAddProduct}
        onClose={() => {
          setSelectedProduct(null)
          setIsAddDialogOpen(false)
        }}
      />
    </div>
  )
}
