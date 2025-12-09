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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { UserPlus, X, Image as ImageIcon, Instagram, FileText, Award, Plus } from "lucide-react"
import type { Barber } from "./team-page-content"

interface AddBarberDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  barber?: Barber | null
  onSave: (barber: Barber) => void
  onClose: () => void
}

const defaultSchedule = {
  monday: { start: "09:00", end: "18:00", available: true },
  tuesday: { start: "09:00", end: "18:00", available: true },
  wednesday: { start: "09:00", end: "18:00", available: true },
  thursday: { start: "09:00", end: "18:00", available: true },
  friday: { start: "09:00", end: "18:00", available: true },
  saturday: { start: "10:00", end: "16:00", available: true },
  sunday: { start: "", end: "", available: false },
}

export function AddBarberDialog({ open, onOpenChange, barber, onSave, onClose }: AddBarberDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    specialty: "",
    experience: "",
    status: "active" as Barber["status"],
    bio: "",
    instagram: "",
    image: "",
    awards: [] as string[],
  })
  
  const [awardInput, setAwardInput] = useState("")

  useEffect(() => {
    if (barber) {
      setFormData({
        name: barber.name,
        email: barber.email,
        phone: barber.phone,
        role: barber.role,
        specialty: barber.specialty,
        experience: barber.experience,
        status: barber.status,
        bio: barber.bio || "",
        instagram: barber.instagram || "",
        image: barber.image || "",
        awards: barber.awards || [],
      })
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "",
        specialty: "",
        experience: "",
        status: "active",
        bio: "",
        instagram: "",
        image: "",
        awards: [],
      })
    }
    setAwardInput("")
  }, [barber, open])

  const addAward = () => {
    if (awardInput.trim()) {
      setFormData({
        ...formData,
        awards: [...formData.awards, awardInput.trim()],
      })
      setAwardInput("")
    }
  }

  const removeAward = (index: number) => {
    setFormData({
      ...formData,
      awards: formData.awards.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const initials = formData.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)

    const newBarber: Barber = {
      id: barber?.id || Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      specialty: formData.specialty,
      experience: formData.experience,
      status: formData.status,
      avatar: initials,
      rating: barber?.rating || 0,
      clientsToday: barber?.clientsToday || 0,
      revenueToday: barber?.revenueToday || "$0",
      schedule: barber?.schedule || defaultSchedule,
      holidays: barber?.holidays || [],
      offDays: barber?.offDays || [],
      bio: formData.bio,
      instagram: formData.instagram,
      image: formData.image, // This will be sent as imageUrl to API
      awards: formData.awards,
    }

    onSave(newBarber)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">{barber ? "Edit Barber" : "Add New Barber"}</DialogTitle>
              <DialogDescription>
                {barber ? "Update barber information" : "Add a new barber to your team"}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold">
                Full Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Marcus Reed"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="marcus@trimz.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-semibold">
                Phone *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="(555) 123-4567"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm font-semibold">
                Role *
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) => setFormData({ ...formData, role: value })}
                required
              >
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Master Barber">Master Barber</SelectItem>
                  <SelectItem value="Senior Stylist">Senior Stylist</SelectItem>
                  <SelectItem value="Beard Specialist">Beard Specialist</SelectItem>
                  <SelectItem value="Classic Barber">Classic Barber</SelectItem>
                  <SelectItem value="Junior Stylist">Junior Stylist</SelectItem>
                  <SelectItem value="Color Specialist">Color Specialist</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="specialty" className="text-sm font-semibold">
                Specialty *
              </Label>
              <Input
                id="specialty"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                placeholder="Classic Cuts & Fades"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience" className="text-sm font-semibold">
                Experience *
              </Label>
              <Input
                id="experience"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="15+ years"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-sm font-semibold">
              Status *
            </Label>
            <Select
              value={formData.status}
              onValueChange={(value: Barber["status"]) => setFormData({ ...formData, status: value })}
              required
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-break">On Break</SelectItem>
                <SelectItem value="off">Off</SelectItem>
                <SelectItem value="holiday">Holiday</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="image" className="text-sm font-semibold flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              Profile Image URL
            </Label>
            <Input
              id="image"
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/image.jpg or /images/barber.jpg"
            />
            <p className="text-xs text-muted-foreground">
              Enter a URL or path to the barber's profile image
            </p>
            {formData.image && (
              <div className="mt-2">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-lg border border-border"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* Instagram */}
          <div className="space-y-2">
            <Label htmlFor="instagram" className="text-sm font-semibold flex items-center gap-2">
              <Instagram className="w-4 h-4" />
              Instagram Handle
            </Label>
            <Input
              id="instagram"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              placeholder="@barber.handle or barber.handle"
            />
            <p className="text-xs text-muted-foreground">
              Instagram username (with or without @)
            </p>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio" className="text-sm font-semibold flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Biography / Description
            </Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Write a brief biography about the barber, their expertise, achievements, and what makes them special..."
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              This will be displayed on the public team page
            </p>
          </div>

          {/* Awards */}
          <div className="space-y-2">
            <Label htmlFor="awards" className="text-sm font-semibold flex items-center gap-2">
              <Award className="w-4 h-4" />
              Awards & Achievements
            </Label>
            <div className="flex gap-2">
              <Input
                id="awards"
                value={awardInput}
                onChange={(e) => setAwardInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addAward()
                  }
                }}
                placeholder="Enter award name and press Enter or click Add"
              />
              <Button
                type="button"
                onClick={addAward}
                variant="outline"
                size="icon"
                className="shrink-0"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {formData.awards.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.awards.map((award, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 rounded-full text-sm border border-emerald-500/20"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{award}</span>
                    <button
                      type="button"
                      onClick={() => removeAward(index)}
                      className="ml-1 hover:bg-emerald-500/20 rounded-full p-0.5 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Add awards, certifications, or achievements. These will be displayed on the public team page.
            </p>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25"
            >
              {barber ? "Update Barber" : "Add Barber"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
