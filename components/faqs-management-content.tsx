"use client"

import { useState } from "react"
import { FAQsHeader } from "./faqs-header"
import { FAQsList } from "./faqs-list"
import { AddFAQDialog } from "./add-faq-dialog"

export type FAQ = {
  id: string
  question: string
  answer: string
  category: string
  order: number
  status: "published" | "draft"
  views: number
  helpful: number
  notHelpful: number
  createdAt: string
  updatedAt: string
}

const initialFAQs: FAQ[] = [
  {
    id: "1",
    question: "What services do you offer?",
    answer: "We offer a wide range of barbering services including haircuts, fades, beard trims, hot towel shaves, and styling services.",
    category: "Services",
    order: 1,
    status: "published",
    views: 450,
    helpful: 38,
    notHelpful: 2,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
  },
  {
    id: "2",
    question: "Do you accept walk-ins?",
    answer: "Yes, we accept walk-ins based on availability. However, we recommend booking an appointment in advance to guarantee your preferred time slot.",
    category: "Booking",
    order: 2,
    status: "published",
    views: 320,
    helpful: 28,
    notHelpful: 1,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
  },
  {
    id: "3",
    question: "What are your operating hours?",
    answer: "We are open Monday through Saturday from 9:00 AM to 7:00 PM, and Sunday from 10:00 AM to 5:00 PM.",
    category: "Hours",
    order: 3,
    status: "draft",
    views: 0,
    helpful: 0,
    notHelpful: 0,
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
]

export function FAQsManagementContent() {
  const [faqs, setFAQs] = useState<FAQ[]>(initialFAQs)
  const [selectedFAQ, setSelectedFAQ] = useState<FAQ | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddFAQ = (newFAQ: Omit<FAQ, "id" | "createdAt" | "updatedAt" | "views" | "helpful" | "notHelpful">) => {
    const faq: FAQ = {
      ...newFAQ,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      helpful: 0,
      notHelpful: 0,
    }
    setFAQs([...faqs, faq])
  }

  const handleUpdateFAQ = (updatedFAQ: FAQ) => {
    setFAQs(faqs.map((f) => (f.id === updatedFAQ.id ? { ...updatedFAQ, updatedAt: new Date().toISOString() } : f)))
  }

  const handleDeleteFAQ = (id: string) => {
    setFAQs(faqs.filter((f) => f.id !== id))
  }

  const filteredFAQs = faqs.filter((faq) => {
    const matchesFilter = filter === "all" || faq.status === filter
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <FAQsHeader
        faqs={faqs}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddClick={() => {
          setSelectedFAQ(null)
          setIsAddDialogOpen(true)
        }}
      />
      <FAQsList
        faqs={filteredFAQs}
        onEdit={(faq) => {
          setSelectedFAQ(faq)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteFAQ}
      />

      <AddFAQDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        faq={selectedFAQ}
        onSave={selectedFAQ ? handleUpdateFAQ : handleAddFAQ}
        onClose={() => {
          setSelectedFAQ(null)
          setIsAddDialogOpen(false)
        }}
      />
    </div>
  )
}
