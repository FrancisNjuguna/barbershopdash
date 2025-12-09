"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Phone, MessageSquare } from "lucide-react"

const upcoming = [
  { client: "Chris Brown", service: "Buzz Cut", time: "11:00 AM", barber: "Andre", avatar: "CB", phone: true },
  { client: "Tyler Smith", service: "Fade + Design", time: "12:00 PM", barber: "Marcus", avatar: "TS", phone: false },
  { client: "Kevin Davis", service: "Beard Trim", time: "1:30 PM", barber: "James", avatar: "KD", phone: true },
]

export function UpcomingAppointments() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 pb-3 pt-5 px-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Clock className="w-4 h-4 text-white" />
          </div>
          <CardTitle className="text-base font-bold tracking-tight">Up Next</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5 space-y-2">
        {upcoming.map((apt, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all group/item"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-emerald-500/30">
              {apt.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{apt.client}</p>
              <p className="text-xs text-muted-foreground">
                {apt.service} <span className="text-emerald-500">•</span> {apt.barber}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-emerald-500/10 transition-colors opacity-0 group-hover/item:opacity-100">
                <Phone className="w-4 h-4 text-muted-foreground hover:text-emerald-500" />
              </button>
              <button className="p-2 rounded-lg hover:bg-emerald-500/10 transition-colors opacity-0 group-hover/item:opacity-100">
                <MessageSquare className="w-4 h-4 text-muted-foreground hover:text-emerald-500" />
              </button>
              <p className="text-sm font-bold text-emerald-500 ml-1">{apt.time}</p>
            </div>
          </div>
        ))}
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
