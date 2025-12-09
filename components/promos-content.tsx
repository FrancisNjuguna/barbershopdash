"use client"

import { useState } from "react"
import { PromosHeader } from "./promos-header"
import { PromosList } from "./promos-list"
import { CreatePromoDialog } from "./create-promo-dialog"

export type Promo = {
  id: string
  name: string
  code: string
  description: string
  type: "percentage" | "fixed" | "buy_x_get_y"
  value: number
  minPurchase?: number
  maxDiscount?: number
  applicableTo: string[]
  targetSegment: string
  startDate: string
  endDate: string
  usageLimit?: number
  usageCount: number
  status: "draft" | "active" | "expired" | "paused"
  revenue: number
  conversionRate: number
  createdAt: string
  updatedAt: string
}

const initialPromos: Promo[] = [
  {
    id: "1",
    name: "20% Off First Visit",
    code: "FIRST20",
    description: "Welcome offer for new customers",
    type: "percentage",
    value: 20,
    minPurchase: 30,
    applicableTo: ["All Services"],
    targetSegment: "New Customers",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    usageLimit: 500,
    usageCount: 156,
    status: "active",
    revenue: 4680,
    conversionRate: 31.2,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    name: "Referral Bonus",
    code: "REFER50",
    description: "Get $50 credit when you refer a friend",
    type: "fixed",
    value: 50,
    applicableTo: ["All Services"],
    targetSegment: "All Customers",
    startDate: "2024-01-15",
    endDate: "2024-03-31",
    usageLimit: 200,
    usageCount: 89,
    status: "active",
    revenue: 4450,
    conversionRate: 44.5,
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
  },
]

export function PromosContent() {
  const [promos, setPromos] = useState<Promo[]>(initialPromos)
  const [selectedPromo, setSelectedPromo] = useState<Promo | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "active" | "expired" | "draft" | "paused">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleCreate = (newPromo: Omit<Promo, "id" | "createdAt" | "updatedAt" | "usageCount" | "revenue" | "conversionRate">) => {
    const promo: Promo = {
      ...newPromo,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      usageCount: 0,
      revenue: 0,
      conversionRate: 0,
    }
    setPromos([...promos, promo])
  }

  const handleUpdate = (updatedPromo: Promo) => {
    setPromos(promos.map((p) => (p.id === updatedPromo.id ? { ...updatedPromo, updatedAt: new Date().toISOString() } : p)))
  }

  const handleDelete = (id: string) => {
    setPromos(promos.filter((p) => p.id !== id))
  }

  const filteredPromos = promos.filter((promo) => {
    const matchesFilter = filter === "all" || promo.status === filter
    const matchesSearch = promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.code.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <PromosHeader
        promos={promos}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCreateClick={() => {
          setSelectedPromo(null)
          setIsCreateDialogOpen(true)
        }}
      />
      <PromosList
        promos={filteredPromos}
        onEdit={(promo) => {
          setSelectedPromo(promo)
          setIsCreateDialogOpen(true)
        }}
        onDelete={handleDelete}
      />

      <CreatePromoDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        promo={selectedPromo}
        onSave={selectedPromo ? handleUpdate : handleCreate}
        onClose={() => {
          setSelectedPromo(null)
          setIsCreateDialogOpen(false)
        }}
      />
    </div>
  )
}
