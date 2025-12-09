"use client"

import { useState } from "react"
import { SegmentsHeader } from "./segments-header"
import { SegmentsList } from "./segments-list"
import { CreateSegmentDialog } from "./create-segment-dialog"

export type CustomerSegment = {
  id: string
  name: string
  description: string
  criteria: {
    lastVisit?: number // days ago
    totalSpent?: number
    visitCount?: number
    membership?: string
    tags?: string[]
  }
  customerCount: number
  createdAt: string
  updatedAt: string
}

const initialSegments: CustomerSegment[] = [
  {
    id: "1",
    name: "Inactive Customers",
    description: "Customers who haven't visited in 90+ days",
    criteria: { lastVisit: 90 },
    customerCount: 245,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    name: "VIP Members",
    description: "Top 10% of customers by total spending",
    criteria: { totalSpent: 1000, membership: "premium" },
    customerCount: 89,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-20",
  },
  {
    id: "3",
    name: "New Customers",
    description: "Customers who joined in the last 30 days",
    criteria: { visitCount: 1, lastVisit: 30 },
    customerCount: 156,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-20",
  },
  {
    id: "4",
    name: "At Risk",
    description: "Customers with declining engagement",
    criteria: { lastVisit: 60, visitCount: 3 },
    customerCount: 78,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-20",
  },
]

export function CustomerSegmentsContent() {
  const [segments, setSegments] = useState<CustomerSegment[]>(initialSegments)
  const [selectedSegment, setSelectedSegment] = useState<CustomerSegment | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleCreate = (newSegment: Omit<CustomerSegment, "id" | "createdAt" | "updatedAt" | "customerCount">) => {
    const segment: CustomerSegment = {
      ...newSegment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      customerCount: 0, // Would be calculated
    }
    setSegments([...segments, segment])
  }

  const handleUpdate = (updatedSegment: CustomerSegment) => {
    setSegments(segments.map((s) => (s.id === updatedSegment.id ? { ...updatedSegment, updatedAt: new Date().toISOString() } : s)))
  }

  const handleDelete = (id: string) => {
    setSegments(segments.filter((s) => s.id !== id))
  }

  const filteredSegments = segments.filter((segment) =>
    segment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    segment.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-5">
      <SegmentsHeader
        segments={segments}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCreateClick={() => {
          setSelectedSegment(null)
          setIsCreateDialogOpen(true)
        }}
      />
      <SegmentsList
        segments={filteredSegments}
        onEdit={(segment) => {
          setSelectedSegment(segment)
          setIsCreateDialogOpen(true)
        }}
        onDelete={handleDelete}
      />

      <CreateSegmentDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        segment={selectedSegment}
        onSave={selectedSegment ? handleUpdate : handleCreate}
        onClose={() => {
          setSelectedSegment(null)
          setIsCreateDialogOpen(false)
        }}
      />
    </div>
  )
}
