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
import { MessageSquare, Calendar } from "lucide-react"
import type { SMSCampaign } from "./sms-campaigns-content"

interface CreateSMSCampaignDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  campaign?: SMSCampaign | null
  onSave: (campaign: SMSCampaign) => void
  onClose: () => void
}

export function CreateSMSCampaignDialog({
  open,
  onOpenChange,
  campaign,
  onSave,
  onClose,
}: CreateSMSCampaignDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    recipientSegment: "",
    status: "draft" as SMSCampaign["status"],
    scheduledAt: "",
  })

  useEffect(() => {
    if (campaign) {
      setFormData({
        name: campaign.name,
        message: campaign.message,
        recipientSegment: campaign.recipientSegment,
        status: campaign.status,
        scheduledAt: campaign.scheduledAt ? new Date(campaign.scheduledAt).toISOString().slice(0, 16) : "",
      })
    } else {
      setFormData({
        name: "",
        message: "",
        recipientSegment: "",
        status: "draft",
        scheduledAt: "",
      })
    }
  }, [campaign, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newCampaign: SMSCampaign = {
      id: campaign?.id || Date.now().toString(),
      ...formData,
      recipientCount: 0,
      scheduledAt: formData.scheduledAt ? formData.scheduledAt : null,
      sentAt: campaign?.sentAt || null,
      delivered: campaign?.delivered || 0,
      failed: campaign?.failed || 0,
      clicked: campaign?.clicked || 0,
      deliveryRate: campaign?.deliveryRate || 0,
      clickRate: campaign?.clickRate || 0,
      createdAt: campaign?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(newCampaign)
    onClose()
  }

  const characterCount = formData.message.length
  const smsCount = Math.ceil(characterCount / 160)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{campaign ? "Edit Campaign" : "Create SMS Campaign"}</DialogTitle>
              <DialogDescription>{campaign ? "Update campaign details" : "Send targeted text messages to customers"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold">
                Campaign Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Appointment Reminders"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold">
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: SMSCampaign["status"]) => setFormData({ ...formData, status: value })}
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
            <Label htmlFor="message" className="text-sm font-semibold">
              Message *
            </Label>
            <textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Enter your SMS message (160 characters per SMS)"
              className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
              required
              maxLength={480}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{characterCount} characters</span>
              <span>{smsCount} SMS message{smsCount !== 1 ? 's' : ''}</span>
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
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25"
            >
              {campaign ? "Update Campaign" : "Create Campaign"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
