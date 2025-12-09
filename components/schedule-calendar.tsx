"use client"

import { cn } from "@/lib/utils"
import { format, startOfWeek, addDays, isSameDay } from "date-fns"

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
]

const shifts = [
  { barber: "Marcus J.", day: 0, start: 0, duration: 4, color: "emerald" },
  { barber: "David C.", day: 0, start: 2, duration: 5, color: "blue" },
  { barber: "James W.", day: 0, start: 4, duration: 4, color: "purple" },
  { barber: "Marcus J.", day: 1, start: 1, duration: 5, color: "emerald" },
  { barber: "Sarah K.", day: 1, start: 0, duration: 4, color: "pink" },
  { barber: "David C.", day: 2, start: 0, duration: 6, color: "blue" },
  { barber: "James W.", day: 2, start: 3, duration: 5, color: "purple" },
  { barber: "Marcus J.", day: 3, start: 2, duration: 4, color: "emerald" },
  { barber: "Sarah K.", day: 3, start: 0, duration: 5, color: "pink" },
  { barber: "David C.", day: 4, start: 1, duration: 6, color: "blue" },
  { barber: "James W.", day: 4, start: 0, duration: 4, color: "purple" },
  { barber: "Marcus J.", day: 5, start: 0, duration: 8, color: "emerald" },
  { barber: "David C.", day: 5, start: 0, duration: 8, color: "blue" },
  { barber: "Sarah K.", day: 5, start: 2, duration: 6, color: "pink" },
  { barber: "James W.", day: 6, start: 0, duration: 4, color: "purple" },
]

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  emerald: { bg: "bg-emerald-500/20", border: "border-emerald-500/40", text: "text-emerald-700" },
  blue: { bg: "bg-blue-500/20", border: "border-blue-500/40", text: "text-blue-700" },
  purple: { bg: "bg-purple-500/20", border: "border-purple-500/40", text: "text-purple-700" },
  pink: { bg: "bg-pink-500/20", border: "border-pink-500/40", text: "text-pink-700" },
}

interface ScheduleCalendarProps {
  selectedDate: Date
  onDateChange: (date: Date) => void
  view: "day" | "week" | "month"
}

export function ScheduleCalendar({ selectedDate, onDateChange, view }: ScheduleCalendarProps) {
  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 })
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        {/* Day Headers */}
        <div className="grid grid-cols-8 border-b border-border/30">
          <div className="p-3 border-r border-border/20" />
          {days.map((day, idx) => {
            const isToday = isSameDay(day, new Date())
            return (
              <div
                key={idx}
                className={cn(
                  "p-3 text-center border-r border-border/20 last:border-r-0",
                  isToday && "bg-emerald-500/5",
                )}
              >
                <p className="text-[10px] font-medium text-muted-foreground uppercase">{format(day, "EEE")}</p>
                <p className={cn("text-lg font-bold", isToday ? "text-emerald-600" : "text-foreground")}>
                  {format(day, "d")}
                </p>
              </div>
            )
          })}
        </div>

        {/* Time Grid */}
        <div className="grid grid-cols-8">
          {/* Time Labels */}
          <div className="border-r border-border/20">
            {timeSlots.map((time, idx) => (
              <div
                key={idx}
                className="h-16 flex items-start justify-end pr-2 pt-1 border-b border-border/10 last:border-b-0"
              >
                <span className="text-[10px] font-medium text-muted-foreground">{time}</span>
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {days.map((day, dayIdx) => {
            const dayShifts = shifts.filter((s) => s.day === dayIdx)
            const isToday = isSameDay(day, new Date())

            return (
              <div
                key={dayIdx}
                className={cn("relative border-r border-border/20 last:border-r-0", isToday && "bg-emerald-500/[0.02]")}
              >
                {timeSlots.map((_, slotIdx) => (
                  <div key={slotIdx} className="h-16 border-b border-border/10 last:border-b-0" />
                ))}

                {/* Shifts */}
                {dayShifts.map((shift, shiftIdx) => {
                  const colors = colorMap[shift.color]
                  return (
                    <div
                      key={shiftIdx}
                      className={cn(
                        "absolute left-1 right-1 rounded-lg border-l-[3px] px-2 py-1.5 cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]",
                        colors.bg,
                        colors.border,
                      )}
                      style={{
                        top: `${shift.start * 64 + 4}px`,
                        height: `${shift.duration * 64 - 8}px`,
                      }}
                    >
                      <p className={cn("text-xs font-semibold truncate", colors.text)}>{shift.barber}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {timeSlots[shift.start]} - {timeSlots[shift.start + shift.duration] || "8:00 PM"}
                      </p>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </div>
  )
}
