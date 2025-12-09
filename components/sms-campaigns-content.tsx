"use client"

import { useState } from "react"
import { SMSCampaignsHeader } from "./sms-campaigns-header"
import { SMSCampaignsList } from "./sms-campaigns-list"
import { CreateSMSCampaignDialog } from "./create-sms-campaign-dialog"

export type SMSCampaign = {
  id: string
  name: string
  message: string
  recipientSegment: string
  recipientCount: number
  status: "draft" | "scheduled" | "sending" | "sent" | "paused"
  scheduledAt: string | null
  sentAt: string | null
  delivered: number
  failed: number
  clicked: number
  deliveryRate: number
  clickRate: number
  createdAt: string
  updatedAt: string
}

const initialCampaigns: SMSCampaign[] = [
  {
    id: "1",
    name: "Appointment Reminders",
    message: "Hi! This is a reminder that you have an appointment at TRIMZ tomorrow at 2:00 PM. Reply CANCEL to reschedule.",
    recipientSegment: "Upcoming Appointments",
    recipientCount: 45,
    status: "sent",
    scheduledAt: null,
    sentAt: "2024-01-20T08:00:00",
    delivered: 44,
    failed: 1,
    clicked: 12,
    deliveryRate: 97.8,
    clickRate: 27.3,
    createdAt: "2024-01-19",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    name: "Flash Sale Alert",
    message: "🔥 FLASH SALE! 30% off all services today only! Book now: trimz.com/book Use code: FLASH30",
    recipientSegment: "All Customers",
    recipientCount: 300,
    status: "sent",
    scheduledAt: null,
    sentAt: "2024-01-18T10:00:00",
    delivered: 295,
    failed: 5,
    clicked: 89,
    deliveryRate: 98.3,
    clickRate: 30.2,
    createdAt: "2024-01-17",
    updatedAt: "2024-01-18",
  },
]

export function SMSCampaignsContent() {
  const [campaigns, setCampaigns] = useState<SMSCampaign[]>(initialCampaigns)
  const [selectedCampaign, setSelectedCampaign] = useState<SMSCampaign | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "draft" | "scheduled" | "sending" | "sent" | "paused">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleCreateCampaign = (newCampaign: Omit<SMSCampaign, "id" | "createdAt" | "updatedAt" | "delivered" | "failed" | "clicked" | "deliveryRate" | "clickRate">) => {
    const campaign: SMSCampaign = {
      ...newCampaign,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      delivered: 0,
      failed: 0,
      clicked: 0,
      deliveryRate: 0,
      clickRate: 0,
    }
    setCampaigns([...campaigns, campaign])
  }

  const handleUpdateCampaign = (updatedCampaign: SMSCampaign) => {
    setCampaigns(campaigns.map((c) => (c.id === updatedCampaign.id ? { ...updatedCampaign, updatedAt: new Date().toISOString() } : c)))
  }

  const handleDeleteCampaign = (id: string) => {
    setCampaigns(campaigns.filter((c) => c.id !== id))
  }

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesFilter = filter === "all" || campaign.status === filter
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.message.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <SMSCampaignsHeader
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
      <SMSCampaignsList
        campaigns={filteredCampaigns}
        onEdit={(campaign) => {
          setSelectedCampaign(campaign)
          setIsCreateDialogOpen(true)
        }}
        onDelete={handleDeleteCampaign}
      />

      <CreateSMSCampaignDialog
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
