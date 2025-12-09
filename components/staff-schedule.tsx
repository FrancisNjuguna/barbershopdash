"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle2, XCircle, Coffee, Users2 } from "lucide-react"

const staffSchedule = [
  { name: "Marcus Reed", shift: "9AM - 6PM", status: "working", clients: 8, nextBreak: "1:30 PM" },
  { name: "James Wilson", shift: "10AM - 7PM", status: "break", clients: 6, nextBreak: "On Break" },
  { name: "Andre Thomas", shift: "9AM - 5PM", status: "working", clients: 7, nextBreak: "3:00 PM" },
  { name: "Tony Harris", shift: "Off", status: "off", clients: 0, nextBreak: "-" },
]

export function StaffSchedule() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-3 pt-5 px-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Users2 className="w-4 h-4 text-white" />
          </div>
          <CardTitle className="text-base font-bold tracking-tight">Staff Today</CardTitle>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border/30 text-xs text-muted-foreground font-medium">
          <Clock className="w-3.5 h-3.5" />3 on duty
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5">
        <div className="space-y-2">
          {staffSchedule.map((staff) => (
            <div
              key={staff.name}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                staff.status === "off" ? "opacity-50" : ""
              } ${
                staff.status === "break"
                  ? "bg-amber-500/10 border border-amber-500/20"
                  : staff.status === "working"
                    ? "bg-muted/40 hover:bg-muted/60"
                    : "bg-muted/30"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shadow-lg ${
                  staff.status === "working"
                    ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-emerald-500/30"
                    : staff.status === "break"
                      ? "bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-amber-500/30"
                      : "bg-foreground/10 text-foreground/40"
                }`}
              >
                {staff.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold truncate">{staff.name}</p>
                  {staff.status === "working" && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                  {staff.status === "break" && <Coffee className="w-4 h-4 text-amber-500" />}
                  {staff.status === "off" && <XCircle className="w-4 h-4 text-muted-foreground" />}
                </div>
                <p className="text-xs text-muted-foreground">{staff.shift}</p>
              </div>
              <div className="text-right">
                {staff.status !== "off" && (
                  <>
                    <p className="text-sm font-bold">{staff.clients} clients</p>
                    <p className="text-[10px] text-muted-foreground">{staff.nextBreak}</p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
