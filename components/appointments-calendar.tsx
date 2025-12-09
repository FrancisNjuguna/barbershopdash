"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowUpRight,
  Calendar,
} from "lucide-react"
import { useState } from "react"

interface Appointment {
  time: string
  client: string
  color: string
  service?: string
  barber?: string
  status?: "confirmed" | "pending" | "vip"
}

const calendarData: Record<number, Appointment[]> = {
  5: [
    { time: "9:00", client: "MJ", color: "bg-emerald-500", service: "Haircut", barber: "John", status: "confirmed" },
    { time: "11:00", client: "DW", color: "bg-emerald-600", service: "Beard Trim", barber: "Mike", status: "vip" },
  ],
  6: [
    { time: "10:00", client: "CB", color: "bg-emerald-500", service: "Haircut", barber: "Sarah", status: "confirmed" },
  ],
  8: [
    { time: "9:30", client: "TS", color: "bg-emerald-500", service: "Full Service", barber: "John", status: "confirmed" },
    { time: "2:00", client: "KD", color: "bg-emerald-600", service: "Haircut", barber: "Mike", status: "vip" },
    { time: "4:00", client: "JM", color: "bg-amber-500", service: "Haircut", barber: "Sarah", status: "pending" },
  ],
  10: [
    { time: "11:00", client: "RB", color: "bg-emerald-500", service: "Beard Trim", barber: "John", status: "confirmed" },
  ],
  12: [
    { time: "9:00", client: "AL", color: "bg-emerald-500", service: "Haircut", barber: "Mike", status: "confirmed" },
    { time: "1:00", client: "PH", color: "bg-emerald-600", service: "Full Service", barber: "John", status: "vip" },
  ],
  15: [
    { time: "10:30", client: "SM", color: "bg-emerald-500", service: "Haircut", barber: "Sarah", status: "confirmed" },
  ],
  18: [
    { time: "9:00", client: "WC", color: "bg-emerald-500", service: "Beard Trim", barber: "Mike", status: "confirmed" },
    { time: "11:30", client: "BR", color: "bg-emerald-600", service: "Haircut", barber: "John", status: "vip" },
  ],
  20: [
    { time: "2:00", client: "NL", color: "bg-emerald-500", service: "Full Service", barber: "Sarah", status: "confirmed" },
  ],
  22: [
    { time: "9:00", client: "KT", color: "bg-emerald-500", service: "Haircut", barber: "John", status: "confirmed" },
    { time: "3:00", client: "JB", color: "bg-amber-500", service: "Beard Trim", barber: "Mike", status: "pending" },
  ],
}

const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function AppointmentsCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1))
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [hoveredDay, setHoveredDay] = useState<number | null>(null)

  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const today = new Date()
  const isCurrentMonth = currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear()
  const todayDay = isCurrentMonth ? today.getDate() : null

  const calendarDays = []
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i)
  }

  const totalAppointments = Object.values(calendarData).flat().length
  const confirmedAppointments = Object.values(calendarData)
    .flat()
    .filter((apt) => apt.status === "confirmed" || apt.status === "vip").length
  const pendingAppointments = Object.values(calendarData)
    .flat()
    .filter((apt) => apt.status === "pending").length
  const vipAppointments = Object.values(calendarData).flat().filter((apt) => apt.status === "vip").length

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + (direction === "next" ? 1 : -1), 1)
    )
    setSelectedDay(null)
  }

  const getAppointmentsForDay = (day: number) => {
    return calendarData[day as keyof typeof calendarData] || []
  }

  const selectedDayAppointments = selectedDay ? getAppointmentsForDay(selectedDay) : []

  return (
    <Card className="group relative overflow-hidden bg-background/75 backdrop-blur-xl border border-border/40 h-full shadow-lg shadow-black/10">
      {/* Glassmorphism background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/[0.05] via-transparent to-emerald-500/[0.02]" />
      <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-56 h-56 bg-gradient-to-tl from-emerald-500/8 to-transparent rounded-tl-full blur-2xl" />
      <div className="absolute top-1/2 right-0 w-36 h-36 bg-gradient-to-l from-emerald-500/6 to-transparent rounded-full blur-xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <CardHeader className="relative z-10 pb-3 pt-4 px-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 backdrop-blur-sm border border-emerald-500/30 shadow-sm">
              <CalendarDays className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <CardTitle className="text-base font-bold tracking-tight">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
              <p className="text-[10px] text-muted-foreground mt-0.5">Appointment overview</p>
            </div>
          </div>
          <div className="flex items-center gap-0.5">
            <button
              onClick={() => navigateMonth("prev")}
              className="p-1.5 rounded-lg hover:bg-emerald-500/10 transition-all hover:scale-105 active:scale-95 border border-border/30 hover:border-emerald-500/35 backdrop-blur-sm"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <button
              onClick={() => navigateMonth("next")}
              className="p-1.5 rounded-lg hover:bg-emerald-500/10 transition-all hover:scale-105 active:scale-95 border border-border/30 hover:border-emerald-500/35 backdrop-blur-sm"
            >
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-1.5 mb-3">
          <div className="group relative overflow-hidden rounded-lg border border-emerald-500/15 bg-gradient-to-br from-emerald-500/8 via-emerald-500/4 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <Calendar className="w-3 h-3 text-emerald-500" />
            </div>
            <div className="text-xs font-bold text-foreground">{totalAppointments}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Total</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <CheckCircle2 className="w-3 h-3 text-foreground/50" />
            </div>
            <div className="text-xs font-bold text-foreground">{confirmedAppointments}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Confirmed</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/20 bg-gradient-to-br from-white/30 via-white/15 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <Sparkles className="w-3 h-3 text-foreground/50" />
            </div>
            <div className="text-xs font-bold text-foreground">{vipAppointments}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">VIP</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-amber-500/15 bg-gradient-to-br from-amber-500/8 via-amber-500/4 to-transparent p-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-0.5">
              <AlertCircle className="w-3 h-3 text-amber-500" />
            </div>
            <div className="text-xs font-bold text-foreground">{pendingAppointments}</div>
            <div className="text-[8px] text-muted-foreground mt-0.5">Pending</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-5 pb-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-1.5">
          {days.map((day) => (
            <div
              key={day}
              className="text-center text-[10px] font-bold text-muted-foreground/70 py-1 uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            const appointments = day ? getAppointmentsForDay(day) : []
            const isToday = day === todayDay
            const isSelected = day === selectedDay
            const isHovered = day === hoveredDay
            const hasAppointments = appointments.length > 0
            const appointmentCount = appointments.length

            return (
              <div
                key={index}
                onMouseEnter={() => day && setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
                onClick={() => day && setSelectedDay(selectedDay === day ? null : day)}
                className={`aspect-square p-1 rounded-lg text-center relative transition-all duration-200 group ${
                  day
                    ? "hover:bg-emerald-500/10 cursor-pointer hover:scale-105 hover:shadow-md hover:shadow-emerald-500/10 border border-border/20 hover:border-emerald-500/30 backdrop-blur-sm"
                    : ""
                } ${
                  isToday
                    ? "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/30 border border-emerald-400/50"
                    : ""
                } ${
                  isSelected && !isToday
                    ? "bg-emerald-500/20 border border-emerald-500/50 shadow-sm shadow-emerald-500/20 backdrop-blur-sm"
                    : ""
                } ${isHovered && day ? "ring-1 ring-emerald-500/30" : ""}`}
              >
                {day && (
                  <>
                    <div className="flex items-center justify-between mb-0.5">
                      <span
                        className={`text-[10px] font-bold ${
                          isToday ? "text-white" : isSelected ? "text-emerald-600" : "text-foreground"
                        }`}
                      >
                        {day}
                      </span>
                      {appointmentCount > 0 && (
                        <span
                          className={`text-[8px] font-bold px-0.5 py-0.5 rounded ${
                            isToday
                              ? "bg-white/20 text-white"
                              : "bg-emerald-500/10 text-emerald-600"
                          }`}
                        >
                          {appointmentCount}
                        </span>
                      )}
                    </div>
                    {hasAppointments && (
                      <div className="flex flex-wrap justify-center gap-0.5 mt-0.5">
                        {appointments.slice(0, 4).map((apt, i) => (
                          <div
                            key={i}
                            className={`w-1 h-1 rounded-full ${
                              isToday ? "bg-white/90" : apt.color
                            } shadow-sm group-hover:scale-125 transition-transform`}
                            title={`${apt.time} - ${apt.client}${apt.service ? ` (${apt.service})` : ""}`}
                          />
                        ))}
                        {appointments.length > 4 && (
                          <div
                            className={`w-1 h-1 rounded-full ${
                              isToday ? "bg-white/60" : "bg-muted-foreground/40"
                            }`}
                            title={`+${appointments.length - 4} more`}
                          />
                        )}
                      </div>
                    )}
                    {isHovered && hasAppointments && (
                      <div className="absolute top-full left-0 right-0 mt-1 z-20 bg-background/90 backdrop-blur-xl border border-border/30 rounded-lg shadow-lg p-1.5 text-left">
                        <div className="text-[9px] font-bold text-foreground mb-1">
                          {monthNames[currentDate.getMonth()]} {day}
                        </div>
                        <div className="space-y-0.5">
                          {appointments.slice(0, 3).map((apt, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[9px]">
                              <div className={`w-1.5 h-1.5 rounded-full ${apt.color} shrink-0`} />
                              <span className="font-semibold text-foreground">{apt.time}</span>
                              <span className="text-muted-foreground">{apt.client}</span>
                            </div>
                          ))}
                          {appointments.length > 3 && (
                            <div className="text-[9px] text-muted-foreground pt-0.5 border-t border-border/20">
                              +{appointments.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>

        {/* Selected Day Details */}
        {selectedDay && selectedDayAppointments.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border/30 space-y-1.5">
            <div className="flex items-center justify-between mb-1.5">
              <div className="text-xs font-bold text-foreground">
                {monthNames[currentDate.getMonth()]} {selectedDay} - Appointments
              </div>
              <button
                onClick={() => setSelectedDay(null)}
                className="text-[10px] text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>
            <div className="space-y-1.5 max-h-24 overflow-y-auto">
              {selectedDayAppointments.map((apt, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-1.5 rounded-lg border border-border/30 bg-gradient-to-r from-white/40 via-white/25 to-transparent hover:border-emerald-500/35 hover:bg-emerald-500/8 transition-all backdrop-blur-sm"
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${apt.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-2.5 h-2.5 text-muted-foreground" />
                      <span className="text-[10px] font-semibold text-foreground">{apt.time}</span>
                      <span className="text-[10px] font-medium text-foreground">{apt.client}</span>
                      {apt.status === "vip" && (
                        <span className="text-[8px] px-1 py-0.5 rounded bg-emerald-600/20 text-emerald-600 font-semibold">
                          VIP
                        </span>
                      )}
                      {apt.status === "pending" && (
                        <span className="text-[8px] px-1 py-0.5 rounded bg-amber-500/20 text-amber-600 font-semibold">
                          Pending
                        </span>
                      )}
                    </div>
                    {apt.service && (
                      <div className="text-[9px] text-muted-foreground mt-0.5 flex items-center gap-1">
                        <span>{apt.service}</span>
                        {apt.barber && <span>• {apt.barber}</span>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-border/30 flex-wrap">
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[9px] text-muted-foreground font-medium">Confirmed</span>
          </div>
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-600/10 border border-emerald-600/20 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="text-[9px] text-muted-foreground font-medium">VIP</span>
          </div>
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-[9px] text-muted-foreground font-medium">Pending</span>
          </div>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
