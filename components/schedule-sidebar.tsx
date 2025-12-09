"use client"

import { Users, Clock, Calendar, Plus, Palmtree } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

const staffList = [
  { name: "Marcus Johnson", role: "Senior Barber", status: "working", hours: "9AM - 5PM", avatar: "MJ" },
  { name: "David Chen", role: "Master Barber", status: "working", hours: "11AM - 7PM", avatar: "DC" },
  { name: "James Wilson", role: "Barber", status: "break", hours: "1PM - 9PM", avatar: "JW" },
  { name: "Sarah Kim", role: "Stylist", status: "off", hours: "Off Today", avatar: "SK" },
  { name: "Mike Brown", role: "Junior Barber", status: "working", hours: "10AM - 6PM", avatar: "MB" },
]

const timeOffRequests = [
  { name: "David Chen", dates: "Dec 20-24", reason: "Holiday", status: "pending" },
  { name: "Sarah Kim", dates: "Dec 15", reason: "Personal", status: "approved" },
  { name: "James Wilson", dates: "Dec 28-30", reason: "Vacation", status: "pending" },
]

const statusColors = {
  working: { bg: "bg-emerald-500", ring: "ring-emerald-500/30" },
  break: { bg: "bg-yellow-500", ring: "ring-yellow-500/30" },
  off: { bg: "bg-gray-400", ring: "ring-gray-400/30" },
}

interface ScheduleSidebarProps {
  selectedDate: Date
}

export function ScheduleSidebar({ selectedDate }: ScheduleSidebarProps) {
  return (
    <div className="space-y-5">
      {/* Staff Status */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Users className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Staff Status</h3>
                <p className="text-[10px] text-muted-foreground">{format(selectedDate, "EEEE, MMM d")}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {staffList.map((staff, idx) => {
              const statusColor = statusColors[staff.status as keyof typeof statusColors]
              return (
                <div
                  key={idx}
                  className="group flex items-center gap-3 p-2.5 rounded-lg border border-border/30 bg-gradient-to-br from-white/50 to-white/30 hover:border-emerald-500/30 transition-all cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">
                      {staff.avatar}
                    </div>
                    <div
                      className={cn(
                        "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white",
                        statusColor.bg,
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{staff.name}</p>
                    <p className="text-[10px] text-muted-foreground">{staff.hours}</p>
                  </div>
                  <span
                    className={cn(
                      "text-[9px] font-semibold px-1.5 py-0.5 rounded-full capitalize",
                      staff.status === "working"
                        ? "text-emerald-600 bg-emerald-500/10"
                        : staff.status === "break"
                          ? "text-yellow-600 bg-yellow-500/10"
                          : "text-gray-600 bg-gray-500/10",
                    )}
                  >
                    {staff.status}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Time Off Requests */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />

        <div className="relative z-10 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Palmtree className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Time Off Requests</h3>
                <p className="text-[10px] text-muted-foreground">Pending approvals</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-600">
              2 pending
            </span>
          </div>

          <div className="space-y-2">
            {timeOffRequests.map((request, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg border border-border/30 bg-gradient-to-br from-white/50 to-white/30"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-semibold text-foreground">{request.name}</p>
                    <p className="text-[10px] text-muted-foreground">{request.dates}</p>
                  </div>
                  <span
                    className={cn(
                      "text-[9px] font-semibold px-1.5 py-0.5 rounded-full capitalize",
                      request.status === "pending"
                        ? "text-yellow-600 bg-yellow-500/10"
                        : "text-emerald-600 bg-emerald-500/10",
                    )}
                  >
                    {request.status}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mb-2">Reason: {request.reason}</p>
                {request.status === "pending" && (
                  <div className="flex gap-2">
                    <button className="flex-1 text-[10px] font-semibold py-1 rounded bg-emerald-500 text-white hover:bg-emerald-600 transition-colors">
                      Approve
                    </button>
                    <button className="flex-1 text-[10px] font-semibold py-1 rounded bg-red-500/10 text-red-600 hover:bg-red-500/20 transition-colors">
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Quick Actions */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-emerald-500/10 via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent" />

        <div className="relative z-10 p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-9 border-border/50 hover:border-emerald-500/30 hover:bg-emerald-500/5 bg-transparent"
            >
              <Plus className="w-3.5 h-3.5 mr-2 text-emerald-600" />
              Add New Shift
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-9 border-border/50 hover:border-emerald-500/30 hover:bg-emerald-500/5 bg-transparent"
            >
              <Calendar className="w-3.5 h-3.5 mr-2 text-emerald-600" />
              Publish Schedule
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-9 border-border/50 hover:border-emerald-500/30 hover:bg-emerald-500/5 bg-transparent"
            >
              <Clock className="w-3.5 h-3.5 mr-2 text-emerald-600" />
              Set Availability
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
