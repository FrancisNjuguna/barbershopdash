"use client"

import { useState } from "react"
import { PushNotificationsHeader } from "./push-notifications-header"
import { PushNotificationsList } from "./push-notifications-list"
import { CreatePushNotificationDialog } from "./create-push-notification-dialog"

export type PushNotification = {
  id: string
  title: string
  body: string
  imageUrl?: string
  actionUrl?: string
  recipientSegment: string
  recipientCount: number
  status: "draft" | "scheduled" | "sending" | "sent" | "paused"
  scheduledAt: string | null
  sentAt: string | null
  delivered: number
  opened: number
  clicked: number
  deliveryRate: number
  openRate: number
  clickRate: number
  createdAt: string
  updatedAt: string
}

const initialNotifications: PushNotification[] = [
  {
    id: "1",
    title: "New Service Available!",
    body: "Check out our new premium styling service. Book now and get 20% off!",
    imageUrl: "/placeholder.jpg",
    actionUrl: "trimz.com/services",
    recipientSegment: "All Customers",
    recipientCount: 1200,
    status: "sent",
    scheduledAt: null,
    sentAt: "2024-01-20T10:00:00",
    delivered: 1180,
    opened: 540,
    clicked: 98,
    deliveryRate: 98.3,
    openRate: 45.8,
    clickRate: 18.1,
    createdAt: "2024-01-19",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    title: "Booking Confirmation",
    body: "Your appointment with Marcus is confirmed for tomorrow at 2:00 PM",
    recipientSegment: "Upcoming Appointments",
    recipientCount: 45,
    status: "sent",
    scheduledAt: null,
    sentAt: "2024-01-20T08:00:00",
    delivered: 44,
    opened: 38,
    clicked: 12,
    deliveryRate: 97.8,
    openRate: 86.4,
    clickRate: 31.6,
    createdAt: "2024-01-19",
    updatedAt: "2024-01-20",
  },
]

export function PushNotificationsContent() {
  const [notifications, setNotifications] = useState<PushNotification[]>(initialNotifications)
  const [selectedNotification, setSelectedNotification] = useState<PushNotification | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "draft" | "scheduled" | "sending" | "sent" | "paused">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleCreate = (newNotification: Omit<PushNotification, "id" | "createdAt" | "updatedAt" | "delivered" | "opened" | "clicked" | "deliveryRate" | "openRate" | "clickRate">) => {
    const notification: PushNotification = {
      ...newNotification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      delivered: 0,
      opened: 0,
      clicked: 0,
      deliveryRate: 0,
      openRate: 0,
      clickRate: 0,
    }
    setNotifications([...notifications, notification])
  }

  const handleUpdate = (updatedNotification: PushNotification) => {
    setNotifications(notifications.map((n) => (n.id === updatedNotification.id ? { ...updatedNotification, updatedAt: new Date().toISOString() } : n)))
  }

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter = filter === "all" || notification.status === filter
    const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.body.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <PushNotificationsHeader
        notifications={notifications}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCreateClick={() => {
          setSelectedNotification(null)
          setIsCreateDialogOpen(true)
        }}
      />
      <PushNotificationsList
        notifications={filteredNotifications}
        onEdit={(notification) => {
          setSelectedNotification(notification)
          setIsCreateDialogOpen(true)
        }}
        onDelete={handleDelete}
      />

      <CreatePushNotificationDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        notification={selectedNotification}
        onSave={selectedNotification ? handleUpdate : handleCreate}
        onClose={() => {
          setSelectedNotification(null)
          setIsCreateDialogOpen(false)
        }}
      />
    </div>
  )
}
