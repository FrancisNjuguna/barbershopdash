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
import { Calendar, Clock } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import type { Barber } from "./team-page-content"

interface BarberScheduleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  barber: Barber
  onSave: (barberId: string, schedule: Barber["schedule"]) => void
}

const daysOfWeek = [
  { key: "monday", label: "Monday" },
  { key: "tuesday", label: "Tuesday" },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday", label: "Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
  { key: "sunday", label: "Sunday" },
] as const

export function BarberScheduleDialog({ open, onOpenChange, barber, onSave }: BarberScheduleDialogProps) {
  const [schedule, setSchedule] = useState<Barber["schedule"]>(barber.schedule)

  useEffect(() => {
    setSchedule(barber.schedule)
  }, [barber, open])

  const handleDayToggle = (day: keyof Barber["schedule"]) => {
    setSchedule({
      ...schedule,
      [day]: {
        ...schedule[day],
        available: !schedule[day].available,
      },
    })
  }

  const handleTimeChange = (day: keyof Barber["schedule"], field: "start" | "end", value: string) => {
    setSchedule({
      ...schedule,
      [day]: {
        ...schedule[day],
        [field]: value,
      },
    })
  }

  const handleSave = () => {
    onSave(barber.id, schedule)
  }

  const handleCopyToAll = (day: keyof Barber["schedule"]) => {
    const daySchedule = schedule[day]
    const newSchedule = { ...schedule }
    Object.keys(newSchedule).forEach((key) => {
      newSchedule[key as keyof Barber["schedule"]] = {
        ...daySchedule,
        available: daySchedule.available,
      }
    })
    setSchedule(newSchedule)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">Manage Schedule</DialogTitle>
              <DialogDescription>Set working hours for {barber.name}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {daysOfWeek.map((day) => {
            const dayKey = day.key as keyof Barber["schedule"]
            const daySchedule = schedule[dayKey]

            return (
              <div
                key={dayKey}
                className="p-4 rounded-xl border border-border/30 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={daySchedule.available}
                      onCheckedChange={() => handleDayToggle(dayKey)}
                    />
                    <Label className="text-sm font-semibold cursor-pointer">{day.label}</Label>
                  </div>
                  {daySchedule.available && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyToAll(dayKey)}
                      className="text-xs h-7"
                    >
                      Copy to All
                    </Button>
                  )}
                </div>

                {daySchedule.available ? (
                  <div className="grid grid-cols-2 gap-3 ml-11">
                    <div className="space-y-2">
                      <Label htmlFor={`${dayKey}-start`} className="text-xs text-muted-foreground">
                        Start Time
                      </Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id={`${dayKey}-start`}
                          type="time"
                          value={daySchedule.start}
                          onChange={(e) => handleTimeChange(dayKey, "start", e.target.value)}
                          className="pl-9"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`${dayKey}-end`} className="text-xs text-muted-foreground">
                        End Time
                      </Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id={`${dayKey}-end`}
                          type="time"
                          value={daySchedule.end}
                          onChange={(e) => handleTimeChange(dayKey, "end", e.target.value)}
                          className="pl-9"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="ml-11 text-sm text-muted-foreground italic">Day off</div>
                )}
              </div>
            )
          })}
        </div>

        <DialogFooter className="gap-2 pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25"
          >
            Save Schedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
