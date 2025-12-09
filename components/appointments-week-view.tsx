"use client"

import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, MoreHorizontal, Scissors } from "lucide-react"

const timeSlots = ["8:00", "9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"]

const weekDays = [
  { day: "Mon", date: 2, isToday: false },
  { day: "Tue", date: 3, isToday: false },
  { day: "Wed", date: 4, isToday: false },
  { day: "Thu", date: 5, isToday: false },
  { day: "Fri", date: 6, isToday: true },
  { day: "Sat", date: 7, isToday: false },
  { day: "Sun", date: 8, isToday: false },
]

const appointments = [
  {
    id: "1",
    day: 4,
    start: "9:00",
    duration: 1,
    client: "Michael Johnson",
    service: "Premium Cut",
    barber: "Marcus",
    status: "confirmed",
    avatar: "MJ",
  },
  {
    id: "2",
    day: 4,
    start: "11:00",
    duration: 1.5,
    client: "David Williams",
    service: "Full Package",
    barber: "Diego",
    status: "confirmed",
    avatar: "DW",
  },
  {
    id: "3",
    day: 4,
    start: "14:00",
    duration: 1,
    client: "Chris Brown",
    service: "Beard Trim",
    barber: "Chris",
    status: "pending",
    avatar: "CB",
  },
  {
    id: "4",
    day: 5,
    start: "9:00",
    duration: 2,
    client: "Tyler Smith",
    service: "VIP Experience",
    barber: "Marcus",
    status: "confirmed",
    avatar: "TS",
  },
  {
    id: "5",
    day: 5,
    start: "13:00",
    duration: 1,
    client: "Kevin Davis",
    service: "Haircut",
    barber: "Tyler",
    status: "confirmed",
    avatar: "KD",
  },
  {
    id: "6",
    day: 6,
    start: "10:00",
    duration: 1,
    client: "James Miller",
    service: "Haircut",
    barber: "Marcus",
    status: "in-progress",
    avatar: "JM",
  },
  {
    id: "7",
    day: 6,
    start: "11:30",
    duration: 1.5,
    client: "Robert Brown",
    service: "Full Package",
    barber: "Diego",
    status: "confirmed",
    avatar: "RB",
  },
  {
    id: "8",
    day: 6,
    start: "14:00",
    duration: 1,
    client: "William Clark",
    service: "Beard Trim",
    barber: "Chris",
    status: "pending",
    avatar: "WC",
  },
  {
    id: "9",
    day: 6,
    start: "16:00",
    duration: 1,
    client: "Daniel Lee",
    service: "Haircut",
    barber: "Tyler",
    status: "confirmed",
    avatar: "DL",
  },
  {
    id: "10",
    day: 7,
    start: "9:00",
    duration: 1,
    client: "Andrew Wilson",
    service: "Haircut",
    barber: "Marcus",
    status: "confirmed",
    avatar: "AW",
  },
  {
    id: "11",
    day: 7,
    start: "11:00",
    duration: 2,
    client: "VIP Client",
    service: "VIP Experience",
    barber: "Diego",
    status: "confirmed",
    avatar: "VC",
  },
  {
    id: "12",
    day: 8,
    start: "10:00",
    duration: 1,
    client: "Brian Adams",
    service: "Beard Trim",
    barber: "Chris",
    status: "pending",
    avatar: "BA",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed":
      return "from-emerald-500/90 to-emerald-600/90 border-emerald-400/50"
    case "pending":
      return "from-amber-500/90 to-amber-600/90 border-amber-400/50"
    case "in-progress":
      return "from-blue-500/90 to-blue-600/90 border-blue-400/50"
    case "completed":
      return "from-gray-400/90 to-gray-500/90 border-gray-300/50"
    default:
      return "from-gray-500/90 to-gray-600/90 border-gray-400/50"
  }
}

interface AppointmentsWeekViewProps {
  selectedDate: Date
  onSelectAppointment: (id: string | null) => void
}

export function AppointmentsWeekView({ selectedDate, onSelectAppointment }: AppointmentsWeekViewProps) {
  const getSlotIndex = (time: string) => timeSlots.indexOf(time)

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-2xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.03]" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg hover:bg-muted/80 transition-all hover:scale-105 active:scale-95">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-base font-bold tracking-tight">December 2025</h3>
            <p className="text-xs text-muted-foreground">Week 49</p>
          </div>
          <button className="p-2 rounded-lg hover:bg-muted/80 transition-all hover:scale-105 active:scale-95">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 transition-colors">
            Today
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="relative z-10">
        {/* Day Headers */}
        <div className="grid grid-cols-8 border-b border-border/30">
          <div className="p-3 border-r border-border/20" /> {/* Time column header */}
          {weekDays.map((day) => (
            <div
              key={day.day}
              className={`p-3 text-center border-r border-border/20 last:border-r-0 ${
                day.isToday ? "bg-emerald-500/5" : ""
              }`}
            >
              <p className="text-xs font-medium text-muted-foreground mb-1">{day.day}</p>
              <div
                className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                  day.isToday
                    ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                    : "text-foreground"
                }`}
              >
                {day.date}
              </div>
            </div>
          ))}
        </div>

        {/* Time Grid */}
        <div className="relative max-h-[500px] overflow-y-auto">
          {timeSlots.map((time, timeIndex) => (
            <div key={time} className="grid grid-cols-8 border-b border-border/20 last:border-b-0">
              {/* Time Label */}
              <div className="p-2 pr-3 text-right border-r border-border/20">
                <span className="text-xs font-medium text-muted-foreground">{time}</span>
              </div>

              {/* Day Cells */}
              {weekDays.map((day, dayIndex) => {
                const dayAppointments = appointments.filter((apt) => apt.day === day.date && apt.start === time)

                return (
                  <div
                    key={`${day.day}-${time}`}
                    className={`relative h-16 border-r border-border/20 last:border-r-0 hover:bg-muted/30 transition-colors cursor-pointer group ${
                      day.isToday ? "bg-emerald-500/[0.02]" : ""
                    }`}
                  >
                    {/* Appointments */}
                    {dayAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        onClick={() => onSelectAppointment(apt.id)}
                        className={`absolute inset-x-1 top-1 z-10 rounded-lg bg-gradient-to-br ${getStatusColor(apt.status)} border backdrop-blur-sm cursor-pointer hover:scale-[1.02] transition-all shadow-lg overflow-hidden group/apt`}
                        style={{
                          height: `${apt.duration * 64 - 8}px`,
                        }}
                      >
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover/apt:opacity-100 transition-opacity" />

                        <div className="relative z-10 p-2 h-full flex flex-col">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-1.5">
                              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[8px] font-bold text-white">
                                {apt.avatar}
                              </div>
                              <span className="text-[10px] font-semibold text-white truncate max-w-[60px]">
                                {apt.client.split(" ")[0]}
                              </span>
                            </div>
                            <button className="opacity-0 group-hover/apt:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-3 h-3 text-white/70" />
                            </button>
                          </div>
                          {apt.duration >= 1 && (
                            <div className="mt-auto">
                              <p className="text-[9px] text-white/80 flex items-center gap-1">
                                <Scissors className="w-2.5 h-2.5" />
                                {apt.service}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Add button on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                        <span className="text-emerald-600 text-xs">+</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
