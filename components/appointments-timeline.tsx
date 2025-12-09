"use client"

import { Card } from "@/components/ui/card"
import { User, Scissors, Phone, Mail, MoreVertical, Check, X, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"

const todayAppointments = [
  {
    id: "1",
    time: "8:00 AM",
    endTime: "8:45 AM",
    client: "Michael Johnson",
    phone: "+1 234 567 890",
    email: "michael@email.com",
    service: "Premium Haircut",
    price: "$45",
    barber: "Marcus",
    barberAvatar: "M",
    status: "completed",
    avatar: "MJ",
    notes: "Regular client, prefers fade on sides",
  },
  {
    id: "2",
    time: "9:00 AM",
    endTime: "10:30 AM",
    client: "David Williams",
    phone: "+1 234 567 891",
    email: "david@email.com",
    service: "Full Package",
    price: "$85",
    barber: "Diego",
    barberAvatar: "D",
    status: "completed",
    avatar: "DW",
    notes: "VIP Member",
  },
  {
    id: "3",
    time: "10:00 AM",
    endTime: "10:45 AM",
    client: "James Miller",
    phone: "+1 234 567 892",
    email: "james@email.com",
    service: "Haircut",
    price: "$35",
    barber: "Marcus",
    barberAvatar: "M",
    status: "in-progress",
    avatar: "JM",
    notes: "",
  },
  {
    id: "4",
    time: "11:00 AM",
    endTime: "11:45 AM",
    client: "Robert Brown",
    phone: "+1 234 567 893",
    email: "robert@email.com",
    service: "Beard Trim",
    price: "$25",
    barber: "Chris",
    barberAvatar: "C",
    status: "confirmed",
    avatar: "RB",
    notes: "First time client",
  },
  {
    id: "5",
    time: "11:30 AM",
    endTime: "1:00 PM",
    client: "Tyler Smith",
    phone: "+1 234 567 894",
    email: "tyler@email.com",
    service: "VIP Experience",
    price: "$120",
    barber: "Diego",
    barberAvatar: "D",
    status: "confirmed",
    avatar: "TS",
    notes: "VIP Member - Hot towel shave included",
  },
  {
    id: "6",
    time: "2:00 PM",
    endTime: "2:45 PM",
    client: "Kevin Davis",
    phone: "+1 234 567 895",
    email: "kevin@email.com",
    service: "Haircut",
    price: "$35",
    barber: "Tyler",
    barberAvatar: "T",
    status: "pending",
    avatar: "KD",
    notes: "",
  },
]

const getStatusStyles = (status: string) => {
  switch (status) {
    case "completed":
      return { bg: "bg-gray-100 border-gray-200", text: "text-gray-600", dot: "bg-gray-400" }
    case "in-progress":
      return { bg: "bg-blue-50 border-blue-200", text: "text-blue-600", dot: "bg-blue-500 animate-pulse" }
    case "confirmed":
      return { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-600", dot: "bg-emerald-500" }
    case "pending":
      return { bg: "bg-amber-50 border-amber-200", text: "text-amber-600", dot: "bg-amber-500" }
    default:
      return { bg: "bg-gray-50 border-gray-200", text: "text-gray-600", dot: "bg-gray-400" }
  }
}

interface AppointmentsTimelineProps {
  selectedDate: Date
  onSelectAppointment: (id: string | null) => void
}

export function AppointmentsTimeline({ selectedDate, onSelectAppointment }: AppointmentsTimelineProps) {
  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-2xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.03]" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 border-b border-border/30">
        <div>
          <h3 className="text-base font-bold tracking-tight">Today&apos;s Schedule</h3>
          <p className="text-xs text-muted-foreground">Friday, December 6, 2025</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-muted/50">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <span className="text-xs text-muted-foreground">Done: 2</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs text-muted-foreground">Now: 1</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Next: 3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative z-10 p-4 space-y-3 max-h-[540px] overflow-y-auto">
        {todayAppointments.map((apt, index) => {
          const styles = getStatusStyles(apt.status)
          return (
            <div
              key={apt.id}
              onClick={() => onSelectAppointment(apt.id)}
              className={`group relative overflow-hidden rounded-xl border ${styles.bg} p-4 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.01]`}
            >
              {/* Timeline connector */}
              {index < todayAppointments.length - 1 && (
                <div className="absolute left-[27px] top-14 bottom-0 w-[2px] bg-border/50 translate-y-4" />
              )}

              {/* Left: Time and status indicator */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full ${styles.dot} ring-4 ring-white shadow-sm z-10`} />
                  <div className="mt-2 text-center">
                    <p className="text-xs font-bold text-foreground">{apt.time}</p>
                    <p className="text-[10px] text-muted-foreground">{apt.endTime}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-emerald-500/20">
                          {apt.avatar}
                        </div>
                        {apt.status === "in-progress" && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                            <Play className="w-2 h-2 text-white fill-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground">{apt.client}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${styles.bg} ${styles.text} border`}
                          >
                            {apt.status === "in-progress" && (
                              <span className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
                            )}
                            {apt.status.replace("-", " ")}
                          </span>
                          {apt.notes && (
                            <span className="text-[10px] text-muted-foreground truncate max-w-[150px]">
                              {apt.notes}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                        <Phone className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                        <Mail className="w-3.5 h-3.5" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                        <MoreVertical className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Scissors className="w-3.5 h-3.5" />
                      <span>{apt.service}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <User className="w-3.5 h-3.5" />
                      <span>{apt.barber}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-emerald-600">{apt.price}</span>
                    </div>
                  </div>

                  {/* Action buttons for current appointment */}
                  {apt.status === "in-progress" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30">
                      <Button size="sm" className="h-7 px-3 text-xs bg-emerald-500 hover:bg-emerald-600 text-white">
                        <Check className="w-3 h-3 mr-1" />
                        Complete
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 px-3 text-xs bg-transparent">
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 px-3 text-xs text-destructive hover:text-destructive bg-transparent"
                      >
                        <X className="w-3 h-3 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
