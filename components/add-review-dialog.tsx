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
import { Star } from "lucide-react"
import type { Review } from "./reviews-management-content"
import { cn } from "@/lib/utils"

interface AddReviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  review?: Review | null
  onSave: (review: Review) => void
  onClose: () => void
}

export function AddReviewDialog({ open, onOpenChange, review, onSave, onClose }: AddReviewDialogProps) {
  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    rating: 5,
    title: "",
    comment: "",
    barberName: "",
    service: "",
    status: "pending" as Review["status"],
    verified: false,
  })

  useEffect(() => {
    if (review) {
      setFormData({
        clientName: review.clientName,
        clientEmail: review.clientEmail,
        rating: review.rating,
        title: review.title,
        comment: review.comment,
        barberName: review.barberName,
        service: review.service,
        status: review.status,
        verified: review.verified,
      })
    } else {
      setFormData({
        clientName: "",
        clientEmail: "",
        rating: 5,
        title: "",
        comment: "",
        barberName: "",
        service: "",
        status: "pending",
        verified: false,
      })
    }
  }, [review, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newReview: Review = {
      id: review?.id || Date.now().toString(),
      ...formData,
      createdAt: review?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      helpful: review?.helpful || 0,
    }
    onSave(newReview)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{review ? "Edit Review" : "Create New Review"}</DialogTitle>
              <DialogDescription>{review ? "Update review information" : "Add a new customer review"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName" className="text-sm font-semibold">
                Client Name *
              </Label>
              <Input
                id="clientName"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                placeholder="Client name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="clientEmail" className="text-sm font-semibold">
                Client Email *
              </Label>
              <Input
                id="clientEmail"
                type="email"
                value={formData.clientEmail}
                onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                placeholder="client@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">Rating *</Label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating })}
                  className="focus:outline-none"
                >
                  <Star
                    className={cn(
                      "w-6 h-6 transition-colors",
                      rating <= formData.rating
                        ? "text-amber-500 fill-amber-500"
                        : "text-muted-foreground"
                    )}
                  />
                </button>
              ))}
              <span className="text-sm text-muted-foreground ml-2">{formData.rating} stars</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold">
              Review Title *
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Review title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment" className="text-sm font-semibold">
              Comment *
            </Label>
            <textarea
              id="comment"
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              placeholder="Review comment"
              className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="barberName" className="text-sm font-semibold">
                Barber *
              </Label>
              <Select
                value={formData.barberName}
                onValueChange={(value) => setFormData({ ...formData, barberName: value })}
                required
              >
                <SelectTrigger id="barberName">
                  <SelectValue placeholder="Select barber" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Marcus Reed">Marcus Reed</SelectItem>
                  <SelectItem value="James Wilson">James Wilson</SelectItem>
                  <SelectItem value="Andre Thomas">Andre Thomas</SelectItem>
                  <SelectItem value="Tony Harris">Tony Harris</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="service" className="text-sm font-semibold">
                Service *
              </Label>
              <Input
                id="service"
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                placeholder="Service name"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-semibold">
                Status *
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value: Review["status"]) => setFormData({ ...formData, status: value })}
                required
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="verified" className="text-sm font-semibold">
                Verified Purchase
              </Label>
              <Select
                value={formData.verified ? "yes" : "no"}
                onValueChange={(value) => setFormData({ ...formData, verified: value === "yes" })}
              >
                <SelectTrigger id="verified">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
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
              {review ? "Update Review" : "Create Review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
