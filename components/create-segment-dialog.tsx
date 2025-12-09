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
import { Target } from "lucide-react"
import type { CustomerSegment } from "./customer-segments-content"

interface CreateSegmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  segment?: CustomerSegment | null
  onSave: (segment: CustomerSegment) => void
  onClose: () => void
}

export function CreateSegmentDialog({
  open,
  onOpenChange,
  segment,
  onSave,
  onClose,
}: CreateSegmentDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    lastVisit: 0,
    totalSpent: 0,
    visitCount: 0,
    membership: "",
  })

  useEffect(() => {
    if (segment) {
      setFormData({
        name: segment.name,
        description: segment.description,
        lastVisit: segment.criteria.lastVisit || 0,
        totalSpent: segment.criteria.totalSpent || 0,
        visitCount: segment.criteria.visitCount || 0,
        membership: segment.criteria.membership || "",
      })
    } else {
      setFormData({
        name: "",
        description: "",
        lastVisit: 0,
        totalSpent: 0,
        visitCount: 0,
        membership: "",
      })
    }
  }, [segment, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const criteria: CustomerSegment["criteria"] = {}
    if (formData.lastVisit > 0) criteria.lastVisit = formData.lastVisit
    if (formData.totalSpent > 0) criteria.totalSpent = formData.totalSpent
    if (formData.visitCount > 0) criteria.visitCount = formData.visitCount
    if (formData.membership) criteria.membership = formData.membership

    const newSegment: CustomerSegment = {
      id: segment?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      criteria,
      customerCount: segment?.customerCount || 0,
      createdAt: segment?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(newSegment)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{segment ? "Edit Segment" : "Create Customer Segment"}</DialogTitle>
              <DialogDescription>{segment ? "Update segment criteria" : "Define criteria to target specific customer groups"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-semibold">
              Segment Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Inactive Customers"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold">
              Description *
            </Label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe this customer segment"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
              required
            />
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/20">
            <h4 className="text-sm font-semibold mb-3">Segment Criteria</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="lastVisit" className="text-xs text-muted-foreground">
                  Last Visit (days ago)
                </Label>
                <Input
                  id="lastVisit"
                  type="number"
                  min="0"
                  value={formData.lastVisit}
                  onChange={(e) => setFormData({ ...formData, lastVisit: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalSpent" className="text-xs text-muted-foreground">
                  Total Spent ($)
                </Label>
                <Input
                  id="totalSpent"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.totalSpent}
                  onChange={(e) => setFormData({ ...formData, totalSpent: parseFloat(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="visitCount" className="text-xs text-muted-foreground">
                  Visit Count
                </Label>
                <Input
                  id="visitCount"
                  type="number"
                  min="0"
                  value={formData.visitCount}
                  onChange={(e) => setFormData({ ...formData, visitCount: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="membership" className="text-xs text-muted-foreground">
                  Membership Type
                </Label>
                <Select
                  value={formData.membership}
                  onValueChange={(value) => setFormData({ ...formData, membership: value })}
                >
                  <SelectTrigger id="membership">
                    <SelectValue placeholder="Any membership" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="basic">Basic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25"
            >
              {segment ? "Update Segment" : "Create Segment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
