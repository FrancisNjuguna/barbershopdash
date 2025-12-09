"use client"

import { useState } from "react"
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
import { Package } from "lucide-react"
import type { Product } from "./products-management-content"

interface StockAdjustmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product: Product
  onSave: (productId: string, adjustment: number, reason: string) => void
  onClose: () => void
}

export function StockAdjustmentDialog({
  open,
  onOpenChange,
  product,
  onSave,
  onClose,
}: StockAdjustmentDialogProps) {
  const [adjustment, setAdjustment] = useState(0)
  const [reason, setReason] = useState("")
  const [adjustmentType, setAdjustmentType] = useState<"add" | "subtract" | "set">("add")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    let finalAdjustment = 0
    if (adjustmentType === "add") {
      finalAdjustment = adjustment
    } else if (adjustmentType === "subtract") {
      finalAdjustment = -adjustment
    } else {
      finalAdjustment = adjustment - product.stock
    }
    onSave(product.id, finalAdjustment, reason)
    setAdjustment(0)
    setReason("")
    setAdjustmentType("add")
    onClose()
  }

  const newStock = adjustmentType === "set"
    ? adjustment
    : adjustmentType === "add"
      ? product.stock + adjustment
      : product.stock - adjustment

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">Stock Adjustment</DialogTitle>
              <DialogDescription>{product.name}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="p-3 rounded-lg bg-muted/30">
            <p className="text-xs text-muted-foreground mb-1">Current Stock</p>
            <p className="text-2xl font-bold text-foreground">{product.stock} units</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="adjustmentType">Adjustment Type</Label>
            <Select value={adjustmentType} onValueChange={(value: any) => setAdjustmentType(value)}>
              <SelectTrigger id="adjustmentType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="add">Add Stock</SelectItem>
                <SelectItem value="subtract">Remove Stock</SelectItem>
                <SelectItem value="set">Set Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="adjustment">
              {adjustmentType === "set" ? "New Stock Quantity" : "Quantity"}
            </Label>
            <Input
              id="adjustment"
              type="number"
              min={adjustmentType === "set" ? 0 : 0}
              max={adjustmentType === "subtract" ? product.stock : undefined}
              value={adjustment}
              onChange={(e) => setAdjustment(parseInt(e.target.value) || 0)}
              required
            />
          </div>

          {adjustmentType !== "set" && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-xs text-muted-foreground mb-1">New Stock After Adjustment</p>
              <p className="text-lg font-bold text-emerald-500">{Math.max(0, newStock)} units</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="reason">Reason *</Label>
            <Select value={reason} onValueChange={setReason} required>
              <SelectTrigger id="reason">
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="restock">Restock</SelectItem>
                <SelectItem value="sale">Sale</SelectItem>
                <SelectItem value="damaged">Damaged/Expired</SelectItem>
                <SelectItem value="return">Return</SelectItem>
                <SelectItem value="adjustment">Manual Adjustment</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25"
            >
              Apply Adjustment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
