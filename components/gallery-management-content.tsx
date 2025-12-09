"use client"

import { useState } from "react"
import { GalleryHeader } from "./gallery-header"
import { GalleryGrid } from "./gallery-grid"
import { AddGalleryItemDialog } from "./add-gallery-item-dialog"

export type GalleryItem = {
  id: string
  title: string
  description: string
  imageUrl: string
  category: string
  tags: string[]
  status: "published" | "draft"
  views: number
  likes: number
  featured: boolean
  createdAt: string
  updatedAt: string
}

const initialGalleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Before & After Collection",
    description: "Showcasing our transformation work",
    imageUrl: "/placeholder.jpg",
    category: "Portfolio",
    tags: ["before-after", "transformation"],
    status: "published",
    views: 1250,
    likes: 89,
    featured: true,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
  },
  {
    id: "2",
    title: "Team Portfolio",
    description: "Meet our talented barbers",
    imageUrl: "/placeholder.jpg",
    category: "Team",
    tags: ["team", "barbers"],
    status: "published",
    views: 980,
    likes: 67,
    featured: true,
    createdAt: "2024-01-08",
    updatedAt: "2024-01-08",
  },
  {
    id: "3",
    title: "Modern Fade Styles",
    description: "Latest fade techniques and styles",
    imageUrl: "/placeholder.jpg",
    category: "Styles",
    tags: ["fade", "modern"],
    status: "published",
    views: 750,
    likes: 45,
    featured: false,
    createdAt: "2024-01-12",
    updatedAt: "2024-01-12",
  },
]

export function GalleryManagementContent() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(initialGalleryItems)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddItem = (newItem: Omit<GalleryItem, "id" | "createdAt" | "updatedAt" | "views" | "likes">) => {
    const item: GalleryItem = {
      ...newItem,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      likes: 0,
    }
    setGalleryItems([...galleryItems, item])
  }

  const handleUpdateItem = (updatedItem: GalleryItem) => {
    setGalleryItems(galleryItems.map((i) => (i.id === updatedItem.id ? { ...updatedItem, updatedAt: new Date().toISOString() } : i)))
  }

  const handleDeleteItem = (id: string) => {
    setGalleryItems(galleryItems.filter((i) => i.id !== id))
  }

  const filteredItems = galleryItems.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesCategory && matchesSearch
  })

  const categories = Array.from(new Set(galleryItems.map((item) => item.category)))

  return (
    <div className="space-y-5">
      <GalleryHeader
        galleryItems={galleryItems}
        filter={filter}
        setFilter={setFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        categories={categories}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddClick={() => {
          setSelectedItem(null)
          setIsAddDialogOpen(true)
        }}
      />
      <GalleryGrid
        items={filteredItems}
        onEdit={(item) => {
          setSelectedItem(item)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteItem}
      />

      <AddGalleryItemDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        item={selectedItem}
        categories={categories}
        onSave={selectedItem ? handleUpdateItem : handleAddItem}
        onClose={() => {
          setSelectedItem(null)
          setIsAddDialogOpen(false)
        }}
      />
    </div>
  )
}
