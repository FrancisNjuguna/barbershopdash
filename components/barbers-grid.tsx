"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MoreVertical,
  Edit,
  Trash2,
  Calendar,
  CalendarOff,
  Star,
  TrendingUp,
  Clock,
  CheckCircle2,
  Coffee,
  XCircle,
  Plane,
  Mail,
  Phone,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Barber } from "./team-page-content"
import { cn } from "@/lib/utils"

interface BarbersGridProps {
  barbers: Barber[]
  onEdit: (barber: Barber) => void
  onDelete: (id: string) => void
  onSchedule: (barber: Barber) => void
  onHolidays: (barber: Barber) => void
}

const statusConfig = {
  active: {
    label: "Active",
    icon: CheckCircle2,
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
    dot: "bg-emerald-500",
  },
  "on-break": {
    label: "On Break",
    icon: Coffee,
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
    dot: "bg-amber-500",
  },
  off: {
    label: "Off",
    icon: XCircle,
    className: "bg-muted/50 text-muted-foreground border-border/50",
    dot: "bg-muted-foreground",
  },
  holiday: {
    label: "Holiday",
    icon: Plane,
    className: "bg-blue-500/15 text-blue-500 border-blue-500/30",
    dot: "bg-blue-500",
  },
}

export function BarbersGrid({ barbers, onEdit, onDelete, onSchedule, onHolidays }: BarbersGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {barbers.map((barber) => {
        const status = statusConfig[barber.status]
        const StatusIcon = status.icon

        return (
          <Card
            key={barber.id}
            className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300"
          >
            {/* Premium background */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <CardContent className="relative z-10 p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/30">
                      {barber.avatar}
                    </div>
                    <div className={cn("absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-card", status.dot)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-foreground truncate">{barber.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{barber.role}</p>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => onEdit(barber)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Barber
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onSchedule(barber)}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Manage Schedule
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onHolidays(barber)}>
                      <CalendarOff className="w-4 h-4 mr-2" />
                      Holidays & Off Days
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(barber.id)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Barber
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Status Badge */}
              <div className="mb-4">
                <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                  <StatusIcon className="w-3 h-3 mr-1.5" />
                  {status.label}
                </Badge>
              </div>

              {/* Specialty & Experience */}
              <div className="mb-4 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Specialty</p>
                  <p className="text-sm font-semibold text-foreground">{barber.specialty}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Experience</p>
                  <p className="text-sm font-medium text-foreground">{barber.experience}</p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mb-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail className="w-3.5 h-3.5" />
                  <span className="truncate">{barber.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{barber.phone}</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 mb-4 p-3 rounded-lg bg-muted/30 border border-border/20">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-sm font-bold text-foreground">{barber.rating}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Rating</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-sm font-bold text-foreground">{barber.clientsToday}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Clients</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-sm font-bold text-foreground">{barber.revenueToday}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">Revenue</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => onSchedule(barber)}
                  className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 inline mr-1.5" />
                  Schedule
                </button>
                <button
                  onClick={() => onHolidays(barber)}
                  className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border border-blue-500/20 transition-colors"
                >
                  <CalendarOff className="w-3.5 h-3.5 inline mr-1.5" />
                  Holidays
                </button>
              </div>
            </CardContent>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
          </Card>
        )
      })}
    </div>
  )
}
