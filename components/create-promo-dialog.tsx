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
import { Tag, Calendar } from "lucide-react"
import type { Promo } from "./promos-content"

interface CreatePromoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  promo?: Promo | null
  onSave: (promo: Promo) => void
  onClose: () => void
}

export function CreatePromoDialog({
  open,
  onOpenChange,
  promo,
  onSave,
  onClose,
}: CreatePromoDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    type: "percentage" as Promo["type"],
    value: 0,
    minPurchase: 0,
    maxDiscount: 0,
    applicableTo: [] as string[],
    targetSegment: "",
    startDate: "",
    endDate: "",
    usageLimit: 0,
    status: "draft" as Promo["status"],
  })

  useEffect(() => {
    if (promo) {
      setFormData({
        name: promo.name,
        code: promo.code,
        description: promo.description,
        type: promo.type,
        value: promo.value,
        minPurchase: promo.minPurchase || 0,
        maxDiscount: promo.maxDiscount || 0,
        applicableTo: promo.applicableTo,
        targetSegment: promo.targetSegment,
        startDate: promo.startDate,
        endDate: promo.endDate,
        usageLimit: promo.usageLimit || 0,
        status: promo.status,
      })
    } else {
      setFormData({
        name: "",
        code: "",
        description: "",
        type: "percentage",
        value: 0,
        minPurchase: 0,
        maxDiscount: 0,
        applicableTo: [],
        targetSegment: "",
        startDate: "",
        endDate: "",
        usageLimit: 0,
        status: "draft",
      })
    }
  }, [promo, open])

  const generateCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let code = ""
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setFormData({ ...formData, code })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newPromo: Promo = {
      id: promo?.id || Date.now().toString(),
      ...formData,
      applicableTo: formData.applicableTo.length > 0 ? formData.applicableTo : ["All Services"],
      minPurchase: formData.minPurchase || undefined,
      maxDiscount: formData.maxDiscount || undefined,
      usageLimit: formData.usageLimit || undefined,
      usageCount: promo?.usageCount || 0,
      revenue: promo?.revenue || 0,
      conversionRate: promo?.conversionRate || 0,
      createdAt: promo?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    onSave(newPromo)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
              <Tag className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{promo ? "Edit Promotion" : "Create Promotion"}</DialogTitle>
              <DialogDescription>{promo ? "Update promotion details" : "Create a new discount or promotion"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold">
                Promotion Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., 20% Off First Visit"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="code" className="text-sm font-semibold">
                Promo Code *
              </Label>
              <div className="flex gap-2">
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="FIRST20"
                  required
                  className="uppercase"
                />
                <Button type="button" variant="outline" onClick={generateCode}>
                  Generate
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold">
              Description *
            </Label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Promotion description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type" className="text-sm font-semibold">
                Discount Type *
              </Label>
              <Select
                value={formData.type}
                onValueChange={(value: Promo["type"]) => setFormData({ ...formData, type: value })}
                required
              >
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage Off</SelectItem>
                  <SelectItem value="fixed">Fixed Amount</SelectItem>
                  <SelectItem value="buy_x_get_y">Buy X Get Y</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="value" className="text-sm font-semibold">
                Discount Value *
              </Label>
              <Input
                id="value"
                type="number"
                min="0"
                step="0.01"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                placeholder={formData.type === "percentage" ? "20" : "50"}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold">
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: Promo["status"]) => setFormData({ ...formData, status: value })}
                required
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minPurchase" className="text-sm font-semibold">
                Minimum Purchase ($)
              </Label>
              <Input
                id="minPurchase"
                type="number"
                min="0"
                step="0.01"
                value={formData.minPurchase}
                onChange={(e) => setFormData({ ...formData, minPurchase: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxDiscount" className="text-sm font-semibold">
                Max Discount ($)
              </Label>
              <Input
                id="maxDiscount"
                type="number"
                min="0"
                step="0.01"
                value={formData.maxDiscount}
                onChange={(e) => setFormData({ ...formData, maxDiscount: parseFloat(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-semibold">
                Start Date *
              </Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-semibold">
                End Date *
              </Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="targetSegment" className="text-sm font-semibold">
                Target Segment *
              </Label>
              <Select
                value={formData.targetSegment}
                onValueChange={(value) => setFormData({ ...formData, targetSegment: value })}
                required
              >
                <SelectTrigger id="targetSegment">
                  <SelectValue placeholder="Select segment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Customers">All Customers</SelectItem>
                  <SelectItem value="New Customers">New Customers</SelectItem>
                  <SelectItem value="Inactive Customers">Inactive Customers</SelectItem>
                  <SelectItem value="VIP Members">VIP Members</SelectItem>
                  <SelectItem value="At Risk">At Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="usageLimit" className="text-sm font-semibold">
                Usage Limit
              </Label>
              <Input
                id="usageLimit"
                type="number"
                min="0"
                value={formData.usageLimit}
                onChange={(e) => setFormData({ ...formData, usageLimit: parseInt(e.target.value) || 0 })}
                placeholder="Unlimited"
              />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/20">
            <h4 className="text-sm font-semibold mb-2">Preview</h4>
            <div className="space-y-1 text-sm">
              <p><span className="text-muted-foreground">Code:</span> <span className="font-bold">{formData.code || "—"}</span></p>
              <p><span className="text-muted-foreground">Discount:</span> {
                formData.type === "percentage" ? `${formData.value}% Off` :
                formData.type === "fixed" ? `$${formData.value} Off` :
                "Buy X Get Y"
              }</p>
              <p><span className="text-muted-foreground">Valid:</span> {formData.startDate && formData.endDate ? `${formData.startDate} to ${formData.endDate}` : "—"}</p>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25"
            >
              {promo ? "Update Promo" : "Create Promo"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
