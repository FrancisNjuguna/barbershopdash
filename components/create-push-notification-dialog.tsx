"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Bell, Calendar } from "lucide-react"
import type { PushNotification } from "./push-notifications-content"

interface CreatePushNotificationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  notification?: PushNotification | null
  onSave: (notification: PushNotification) => void
  onClose: () => void
}

export function CreatePushNotificationDialog({
  open,
  onOpenChange,
  notification,
  onSave,
  onClose,
}: CreatePushNotificationDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    imageUrl: "",
    actionUrl: "",
    recipientSegment: "",
    status: "draft" as PushNotification["status"],
    scheduledAt: "",
  })

  useEffect(() => {
    if (notification) {
      setFormData({
        title: notification.title,
        body: notification.body,
        imageUrl: notification.imageUrl || "",
        actionUrl: notification.actionUrl || "",
        recipientSegment: notification.recipientSegment,
        status: notification.status,
        scheduledAt: notification.scheduledAt ? new Date(notification.scheduledAt).toISOString().slice(0, 16) : "",
      })
    } else {
      setFormData({
        title: "",
        body: "",
        imageUrl: "",
        actionUrl: "",
        recipientSegment: "",
        status: "draft",
        scheduledAt: "",
      })
    }
  }, [notification, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newNotification: PushNotification = {
      id: notification?.id || Date.now().toString(),
      ...formData,
      imageUrl: formData.imageUrl || undefined,
      actionUrl: formData.actionUrl || undefined,
      recipientCount: 0,
      scheduledAt: formData.scheduledAt ? formData.scheduledAt : null,
      sentAt: notification?.sentAt || null,
      delivered: notification?.delivered || 0,
      opened: notification?.opened || 0,
      clicked: notification?.clicked || 0,
      deliveryRate: notification?.deliveryRate || 0,
      openRate: notification?.openRate || 0,
      clickRate: notification?.clickRate || 0,
      createdAt: notification?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(newNotification)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{notification ? "Edit Notification" : "Create Push Notification"}</DialogTitle>
              <DialogDescription>{notification ? "Update notification details" : "Send instant app notifications to customers"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-semibold">
                Title *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Notification title"
                required
                maxLength={50}
              />
              <p className="text-xs text-muted-foreground">{formData.title.length}/50 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold">
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: PushNotification["status"]) => setFormData({ ...formData, status: value })}
                required
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="sending">Sending</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="body" className="text-sm font-semibold">
              Message Body *
            </Label>
            <textarea
              id="body"
              value={formData.body}
              onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              placeholder="Enter notification message"
              className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
              required
              maxLength={200}
            />
            <p className="text-xs text-muted-foreground">{formData.body.length}/200 characters</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="imageUrl" className="text-sm font-semibold">
                Image URL (Optional)
              </Label>
              <Input
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="actionUrl" className="text-sm font-semibold">
                Action URL (Optional)
              </Label>
              <Input
                id="actionUrl"
                value={formData.actionUrl}
                onChange={(e) => setFormData({ ...formData, actionUrl: e.target.value })}
                placeholder="trimz.com/services"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipientSegment" className="text-sm font-semibold">
              Target Segment *
            </Label>
            <Select
              value={formData.recipientSegment}
              onValueChange={(value) => setFormData({ ...formData, recipientSegment: value })}
              required
            >
              <SelectTrigger id="recipientSegment">
                <SelectValue placeholder="Select segment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Customers">All Customers</SelectItem>
                <SelectItem value="Upcoming Appointments">Upcoming Appointments</SelectItem>
                <SelectItem value="Inactive Customers">Inactive Customers</SelectItem>
                <SelectItem value="VIP Members">VIP Members</SelectItem>
                <SelectItem value="New Customers">New Customers</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData.status === "scheduled" && (
            <div className="space-y-2">
              <Label htmlFor="scheduledAt" className="text-sm font-semibold">
                Schedule Date & Time *
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="scheduledAt"
                  type="datetime-local"
                  value={formData.scheduledAt}
                  onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })}
                  className="pl-9"
                  required={formData.status === "scheduled"}
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25"
            >
              {notification ? "Update Notification" : "Create Notification"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
