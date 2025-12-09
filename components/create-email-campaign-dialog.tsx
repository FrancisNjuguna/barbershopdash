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
import { Mail, Calendar, Clock } from "lucide-react"
import type { EmailCampaign } from "./email-campaigns-content"

interface CreateEmailCampaignDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  campaign?: EmailCampaign | null
  onSave: (campaign: EmailCampaign) => void
  onClose: () => void
}

export function CreateEmailCampaignDialog({
  open,
  onOpenChange,
  campaign,
  onSave,
  onClose,
}: CreateEmailCampaignDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    template: "",
    recipientSegment: "",
    status: "draft" as EmailCampaign["status"],
    scheduledAt: "",
  })

  useEffect(() => {
    if (campaign) {
      setFormData({
        name: campaign.name,
        subject: campaign.subject,
        template: campaign.template,
        recipientSegment: campaign.recipientSegment,
        status: campaign.status,
        scheduledAt: campaign.scheduledAt ? new Date(campaign.scheduledAt).toISOString().slice(0, 16) : "",
      })
    } else {
      setFormData({
        name: "",
        subject: "",
        template: "",
        recipientSegment: "",
        status: "draft",
        scheduledAt: "",
      })
    }
  }, [campaign, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newCampaign: EmailCampaign = {
      id: campaign?.id || Date.now().toString(),
      ...formData,
      recipientCount: 0, // Would be calculated based on segment
      scheduledAt: formData.scheduledAt ? formData.scheduledAt : null,
      sentAt: campaign?.sentAt || null,
      opens: campaign?.opens || 0,
      clicks: campaign?.clicks || 0,
      bounces: campaign?.bounces || 0,
      unsubscribes: campaign?.unsubscribes || 0,
      openRate: campaign?.openRate || 0,
      clickRate: campaign?.clickRate || 0,
      createdAt: campaign?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(newCampaign)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{campaign ? "Edit Campaign" : "Create Email Campaign"}</DialogTitle>
              <DialogDescription>{campaign ? "Update campaign details" : "Create a new email marketing campaign"}</DialogDescription>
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
                placeholder="e.g., Welcome Series - Day 1"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold">
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: EmailCampaign["status"]) => setFormData({ ...formData, status: value })}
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
            <Label htmlFor="subject" className="text-sm font-semibold">
              Email Subject *
            </Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Enter email subject line"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="template" className="text-sm font-semibold">
                Email Template *
              </Label>
              <Select
                value={formData.template}
                onValueChange={(value) => setFormData({ ...formData, template: value })}
                required
              >
                <SelectTrigger id="template">
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome-series">Welcome Series</SelectItem>
                  <SelectItem value="promotion">Promotion</SelectItem>
                  <SelectItem value="re-engagement">Re-engagement</SelectItem>
                  <SelectItem value="newsletter">Newsletter</SelectItem>
                  <SelectItem value="appointment-reminder">Appointment Reminder</SelectItem>
                  <SelectItem value="custom">Custom Template</SelectItem>
                </SelectContent>
              </Select>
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
                  <SelectItem value="New Customers">New Customers</SelectItem>
                  <SelectItem value="Inactive Customers">Inactive Customers</SelectItem>
                  <SelectItem value="VIP Members">VIP Members</SelectItem>
                  <SelectItem value="At Risk">At Risk</SelectItem>
                  <SelectItem value="Recent Bookings">Recent Bookings</SelectItem>
                </SelectContent>
              </Select>
            </div>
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

          <div className="p-4 rounded-lg bg-muted/30 border border-border/20">
            <h4 className="text-sm font-semibold mb-2">Campaign Preview</h4>
            <div className="space-y-2 text-sm">
              <p><span className="text-muted-foreground">Name:</span> {formData.name || "—"}</p>
              <p><span className="text-muted-foreground">Subject:</span> {formData.subject || "—"}</p>
              <p><span className="text-muted-foreground">Template:</span> {formData.template || "—"}</p>
              <p><span className="text-muted-foreground">Segment:</span> {formData.recipientSegment || "—"}</p>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25"
            >
              {campaign ? "Update Campaign" : "Create Campaign"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
