"use client"

import { useState } from "react"
import { EmailCampaignsHeader } from "./email-campaigns-header"
import { EmailCampaignsList } from "./email-campaigns-list"
import { CreateEmailCampaignDialog } from "./create-email-campaign-dialog"

export type EmailCampaign = {
  id: string
  name: string
  subject: string
  template: string
  recipientSegment: string
  recipientCount: number
  status: "draft" | "scheduled" | "sending" | "sent" | "paused"
  scheduledAt: string | null
  sentAt: string | null
  opens: number
  clicks: number
  bounces: number
  unsubscribes: number
  openRate: number
  clickRate: number
  createdAt: string
  updatedAt: string
}

const initialCampaigns: EmailCampaign[] = [
  {
    id: "1",
    name: "Welcome Series - Day 1",
    subject: "Welcome to TRIMZ! Your journey starts here",
    template: "welcome-series",
    recipientSegment: "New Customers",
    recipientCount: 120,
    status: "sent",
    scheduledAt: null,
    sentAt: "2024-01-15T10:00:00",
    opens: 85,
    clicks: 24,
    bounces: 2,
    unsubscribes: 1,
    openRate: 70.8,
    clickRate: 20.2,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Holiday Promotion - 20% Off",
    subject: "🎉 Special Holiday Offer - 20% Off All Services",
    template: "promotion",
    recipientSegment: "All Customers",
    recipientCount: 500,
    status: "scheduled",
    scheduledAt: "2024-01-25T09:00:00",
    sentAt: null,
    opens: 0,
    clicks: 0,
    bounces: 0,
    unsubscribes: 0,
    openRate: 0,
    clickRate: 0,
    createdAt: "2024-01-20",
    updatedAt: "2024-01-20",
  },
  {
    id: "3",
    name: "Re-engagement - Inactive Customers",
    subject: "We miss you! Come back for a special treat",
    template: "re-engagement",
    recipientSegment: "Inactive Customers",
    recipientCount: 245,
    status: "draft",
    scheduledAt: null,
    sentAt: null,
    opens: 0,
    clicks: 0,
    bounces: 0,
    unsubscribes: 0,
    openRate: 0,
    clickRate: 0,
    createdAt: "2024-01-18",
    updatedAt: "2024-01-18",
  },
]

export function EmailCampaignsContent() {
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>(initialCampaigns)
  const [selectedCampaign, setSelectedCampaign] = useState<EmailCampaign | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "draft" | "scheduled" | "sending" | "sent" | "paused">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleCreateCampaign = (newCampaign: Omit<EmailCampaign, "id" | "createdAt" | "updatedAt" | "opens" | "clicks" | "bounces" | "unsubscribes" | "openRate" | "clickRate">) => {
    const campaign: EmailCampaign = {
      ...newCampaign,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      opens: 0,
      clicks: 0,
      bounces: 0,
      unsubscribes: 0,
      openRate: 0,
      clickRate: 0,
    }
    setCampaigns([...campaigns, campaign])
  }

  const handleUpdateCampaign = (updatedCampaign: EmailCampaign) => {
    setCampaigns(campaigns.map((c) => (c.id === updatedCampaign.id ? { ...updatedCampaign, updatedAt: new Date().toISOString() } : c)))
  }

  const handleDeleteCampaign = (id: string) => {
    setCampaigns(campaigns.filter((c) => c.id !== id))
  }

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesFilter = filter === "all" || campaign.status === filter
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.subject.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <EmailCampaignsHeader
        campaigns={campaigns}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCreateClick={() => {
          setSelectedCampaign(null)
          setIsCreateDialogOpen(true)
        }}
      />
      <EmailCampaignsList
        campaigns={filteredCampaigns}
        onEdit={(campaign) => {
          setSelectedCampaign(campaign)
          setIsCreateDialogOpen(true)
        }}
        onDelete={handleDeleteCampaign}
      />

      <CreateEmailCampaignDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        campaign={selectedCampaign}
        onSave={selectedCampaign ? handleUpdateCampaign : handleCreateCampaign}
        onClose={() => {
          setSelectedCampaign(null)
          setIsCreateDialogOpen(false)
        }}
      />
    </div>
  )
}
