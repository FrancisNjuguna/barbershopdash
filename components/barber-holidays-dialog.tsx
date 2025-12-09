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
import { CalendarOff, Plus, X, Plane, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Barber } from "./team-page-content"

interface BarberHolidaysDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  barber: Barber
  onSave: (barberId: string, holidays: Barber["holidays"], offDays: Barber["offDays"]) => void
}

export function BarberHolidaysDialog({ open, onOpenChange, barber, onSave }: BarberHolidaysDialogProps) {
  const [holidays, setHolidays] = useState<Barber["holidays"]>(barber.holidays)
  const [offDays, setOffDays] = useState<Barber["offDays"]>(barber.offDays)
  const [newHoliday, setNewHoliday] = useState({ date: "", reason: "" })
  const [newOffDay, setNewOffDay] = useState("")

  useEffect(() => {
    setHolidays(barber.holidays)
    setOffDays(barber.offDays)
    setNewHoliday({ date: "", reason: "" })
    setNewOffDay("")
  }, [barber, open])

  const handleAddHoliday = () => {
    if (newHoliday.date && newHoliday.reason) {
      setHolidays([...holidays, { date: newHoliday.date, reason: newHoliday.reason }])
      setNewHoliday({ date: "", reason: "" })
    }
  }

  const handleRemoveHoliday = (date: string) => {
    setHolidays(holidays.filter((h) => h.date !== date))
  }

  const handleAddOffDay = () => {
    if (newOffDay && !offDays.includes(newOffDay)) {
      setOffDays([...offDays, newOffDay])
      setNewOffDay("")
    }
  }

  const handleRemoveOffDay = (day: string) => {
    setOffDays(offDays.filter((d) => d !== day))
  }

  const handleSave = () => {
    onSave(barber.id, holidays, offDays)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
              <CalendarOff className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">Holidays & Off Days</DialogTitle>
              <DialogDescription>Manage holidays and recurring off days for {barber.name}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Holidays Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Plane className="w-4 h-4 text-blue-500" />
                Holidays
              </h3>
            </div>

            {/* Add Holiday Form */}
            <div className="p-4 rounded-xl border border-border/30 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="space-y-2">
                  <Label htmlFor="holiday-date" className="text-xs text-muted-foreground">
                    Date
                  </Label>
                  <Input
                    id="holiday-date"
                    type="date"
                    value={newHoliday.date}
                    onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="holiday-reason" className="text-xs text-muted-foreground">
                    Reason
                  </Label>
                  <Input
                    id="holiday-reason"
                    value={newHoliday.reason}
                    onChange={(e) => setNewHoliday({ ...newHoliday, reason: e.target.value })}
                    placeholder="Christmas, Vacation, etc."
                  />
                </div>
              </div>
              <Button
                type="button"
                onClick={handleAddHoliday}
                size="sm"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                disabled={!newHoliday.date || !newHoliday.reason}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Holiday
              </Button>
            </div>

            {/* Holidays List */}
            <div className="space-y-2">
              {holidays.length === 0 ? (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No holidays scheduled
                </div>
              ) : (
                holidays.map((holiday) => (
                  <div
                    key={holiday.date}
                    className="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-card/50"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{formatDate(holiday.date)}</p>
                        <p className="text-xs text-muted-foreground">{holiday.reason}</p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveHoliday(holiday.date)}
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recurring Off Days Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <CalendarOff className="w-4 h-4 text-amber-500" />
                Recurring Off Days
              </h3>
            </div>

            {/* Add Off Day Form */}
            <div className="p-4 rounded-xl border border-border/30 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm">
              <div className="space-y-2 mb-3">
                <Label htmlFor="off-day" className="text-xs text-muted-foreground">
                  Day of Week
                </Label>
                <select
                  id="off-day"
                  value={newOffDay}
                  onChange={(e) => setNewOffDay(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                >
                  <option value="">Select a day</option>
                  <option value="monday">Monday</option>
                  <option value="tuesday">Tuesday</option>
                  <option value="wednesday">Wednesday</option>
                  <option value="thursday">Thursday</option>
                  <option value="friday">Friday</option>
                  <option value="saturday">Saturday</option>
                  <option value="sunday">Sunday</option>
                </select>
              </div>
              <Button
                type="button"
                onClick={handleAddOffDay}
                size="sm"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white"
                disabled={!newOffDay || offDays.includes(newOffDay)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Off Day
              </Button>
            </div>

            {/* Off Days List */}
            <div className="flex flex-wrap gap-2">
              {offDays.length === 0 ? (
                <div className="text-center py-4 text-sm text-muted-foreground w-full">
                  No recurring off days set
                </div>
              ) : (
                offDays.map((day) => (
                  <Badge
                    key={day}
                    variant="outline"
                    className="bg-amber-500/10 text-amber-600 border-amber-500/30 px-3 py-1.5 text-sm font-semibold"
                  >
                    {day.charAt(0).toUpperCase() + day.slice(1)}
                    <button
                      type="button"
                      onClick={() => handleRemoveOffDay(day)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))
              )}
            </div>
          </div>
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
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
