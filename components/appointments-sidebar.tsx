"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Star,
  Crown,
  Scissors,
  DollarSign,
  Calendar,
  Edit,
  MessageSquare,
  MoreHorizontal,
} from "lucide-react"

const miniCalendarData: Record<number, number> = {
  2: 3,
  3: 1,
  4: 4,
  5: 2,
  6: 6,
  7: 2,
  8: 1,
  10: 2,
  12: 3,
  15: 1,
  18: 4,
  20: 2,
  22: 3,
}

const upcomingSlots = [
  { time: "11:00 AM", available: true },
  { time: "12:00 PM", available: false, client: "Lunch Break" },
  { time: "1:00 PM", available: true },
  { time: "2:00 PM", available: false, client: "Kevin D." },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: true },
  { time: "5:00 PM", available: true },
]

const selectedClient = {
  name: "James Miller",
  avatar: "JM",
  phone: "+1 234 567 892",
  email: "james@email.com",
  address: "123 Main St, New York",
  memberSince: "Mar 2024",
  totalVisits: 24,
  totalSpent: "$1,245",
  lastVisit: "Nov 28, 2025",
  preferredBarber: "Marcus",
  membershipTier: "Gold",
  rating: 4.8,
}

interface AppointmentsSidebarProps {
  selectedDate: Date
  setSelectedDate: (date: Date) => void
  selectedAppointment: string | null
}

export function AppointmentsSidebar({ selectedDate, setSelectedDate, selectedAppointment }: AppointmentsSidebarProps) {
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
  const currentDate = new Date(2025, 11, 1)
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()

  const calendarDays: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) calendarDays.push(null)
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i)

  return (
    <div className="space-y-4">
      {/* Mini Calendar */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

        <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-2 pt-4 px-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/20">
              <CalendarDays className="w-3.5 h-3.5 text-white" />
            </div>
            <CardTitle className="text-sm font-bold">December 2025</CardTitle>
          </div>
          <div className="flex items-center gap-0.5">
            <button className="p-1.5 rounded-md hover:bg-muted/80 transition-all">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 rounded-md hover:bg-muted/80 transition-all">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 px-4 pb-4">
          <div className="grid grid-cols-7 gap-0.5 mb-1">
            {days.map((day) => (
              <div key={day} className="text-center text-[10px] font-bold text-muted-foreground/60 py-1.5 uppercase">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-0.5">
            {calendarDays.map((day, index) => {
              const appointments = day ? miniCalendarData[day] : 0
              const isToday = day === 6
              return (
                <button
                  key={index}
                  className={`aspect-square rounded-lg text-center relative transition-all duration-200 ${
                    day ? "hover:bg-emerald-500/10 cursor-pointer" : ""
                  } ${isToday ? "bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/25" : ""}`}
                >
                  {day && (
                    <>
                      <span className={`text-[11px] font-semibold ${isToday ? "text-white" : "text-foreground"}`}>
                        {day}
                      </span>
                      {appointments > 0 && !isToday && (
                        <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2">
                          <div className="w-1 h-1 rounded-full bg-emerald-500" />
                        </div>
                      )}
                    </>
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>

        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </Card>

      {/* Available Slots */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

        <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-2 pt-4 px-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/20">
              <Clock className="w-3.5 h-3.5 text-white" />
            </div>
            <CardTitle className="text-sm font-bold">Time Slots</CardTitle>
          </div>
          <span className="text-[10px] font-medium text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            5 available
          </span>
        </CardHeader>

        <CardContent className="relative z-10 px-4 pb-4 space-y-1.5">
          {upcomingSlots.map((slot) => (
            <div
              key={slot.time}
              className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                slot.available
                  ? "bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10 cursor-pointer"
                  : "bg-muted/30 border-border/30 opacity-60"
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${slot.available ? "bg-emerald-500" : "bg-muted-foreground/40"}`}
                />
                <span className="text-xs font-medium">{slot.time}</span>
              </div>
              {slot.available ? (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 px-2 text-[10px] text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10"
                >
                  Book
                </Button>
              ) : (
                <span className="text-[10px] text-muted-foreground">{slot.client}</span>
              )}
            </div>
          ))}
        </CardContent>

        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </Card>

      {/* Client Details (shown when appointment selected) */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

        <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-2 pt-4 px-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-md shadow-emerald-500/20">
              <User className="w-3.5 h-3.5 text-white" />
            </div>
            <CardTitle className="text-sm font-bold">Client Profile</CardTitle>
          </div>
          <button className="p-1.5 rounded-md hover:bg-muted/80 transition-all">
            <MoreHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </CardHeader>

        <CardContent className="relative z-10 px-4 pb-4">
          {/* Client Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-base font-bold text-white shadow-lg shadow-emerald-500/25">
                {selectedClient.avatar}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md">
                <Crown className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-foreground">{selectedClient.name}</h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-medium text-amber-600 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/20">
                  {selectedClient.membershipTier} Member
                </span>
                <div className="flex items-center gap-0.5">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span className="text-[10px] font-semibold">{selectedClient.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Phone className="w-3.5 h-3.5" />
              <span>{selectedClient.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Mail className="w-3.5 h-3.5" />
              <span>{selectedClient.email}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{selectedClient.address}</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30">
              <div className="flex items-center gap-1.5 mb-1">
                <Calendar className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Visits</span>
              </div>
              <p className="text-sm font-bold text-foreground">{selectedClient.totalVisits}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30">
              <div className="flex items-center gap-1.5 mb-1">
                <DollarSign className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Total Spent</span>
              </div>
              <p className="text-sm font-bold text-emerald-600">{selectedClient.totalSpent}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30">
              <div className="flex items-center gap-1.5 mb-1">
                <Scissors className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Preferred</span>
              </div>
              <p className="text-sm font-bold text-foreground">{selectedClient.preferredBarber}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/50 border border-border/30">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Last Visit</span>
              </div>
              <p className="text-sm font-bold text-foreground">{selectedClient.lastVisit.split(",")[0]}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="flex-1 h-8 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-md shadow-emerald-500/20"
            >
              <Edit className="w-3 h-3 mr-1.5" />
              Edit Profile
            </Button>
            <Button size="sm" variant="outline" className="h-8 px-3 text-xs border-border/50 bg-transparent">
              <MessageSquare className="w-3 h-3" />
            </Button>
            <Button size="sm" variant="outline" className="h-8 px-3 text-xs border-border/50 bg-transparent">
              <Phone className="w-3 h-3" />
            </Button>
          </div>
        </CardContent>

        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </Card>
    </div>
  )
}
