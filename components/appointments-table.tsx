"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MoreHorizontal,
  Check,
  Clock,
  ClipboardList,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  Filter,
  Search,
  ArrowUpRight,
  Sparkles,
  Star,
  Phone,
  Scissors,
  User,
  Timer,
  Zap,
} from "lucide-react"
import { useState } from "react"

const appointments = [
  {
    id: 1,
    client: "Michael Johnson",
    phone: "(555) 123-4567",
    service: "Fade + Beard",
    barber: "Marcus",
    time: "9:00 AM",
    status: "completed",
    price: "$45",
    tip: "$8",
    duration: "45m",
    notes: "Regular client",
  },
  {
    id: 2,
    client: "David Williams",
    phone: "(555) 234-5678",
    service: "Classic Cut",
    barber: "James",
    time: "10:30 AM",
    status: "in-progress",
    price: "$35",
    tip: "-",
    duration: "30m",
    notes: "VIP member",
  },
  {
    id: 3,
    client: "Chris Brown",
    phone: "(555) 345-6789",
    service: "Buzz Cut",
    barber: "Andre",
    time: "11:00 AM",
    status: "upcoming",
    price: "$25",
    tip: "-",
    duration: "20m",
    notes: "",
  },
  {
    id: 4,
    client: "Tyler Smith",
    phone: "(555) 456-7890",
    service: "Fade + Design",
    barber: "Marcus",
    time: "12:00 PM",
    status: "upcoming",
    price: "$55",
    tip: "-",
    duration: "60m",
    notes: "Design pattern requested",
  },
  {
    id: 5,
    client: "Kevin Davis",
    phone: "(555) 567-8901",
    service: "Beard Trim",
    barber: "James",
    time: "1:30 PM",
    status: "upcoming",
    price: "$20",
    tip: "-",
    duration: "15m",
    notes: "",
  },
  {
    id: 6,
    client: "Jason Miller",
    phone: "(555) 678-9012",
    service: "Full Service",
    barber: "Andre",
    time: "2:00 PM",
    status: "upcoming",
    price: "$65",
    tip: "-",
    duration: "75m",
    notes: "Haircut + Beard + Hot Towel",
  },
  {
    id: 7,
    client: "Ryan Lee",
    phone: "(555) 789-0123",
    service: "Fade",
    barber: "Marcus",
    time: "3:30 PM",
    status: "upcoming",
    price: "$40",
    tip: "-",
    duration: "35m",
    notes: "",
  },
  {
    id: 8,
    client: "Alex Chen",
    phone: "(555) 890-1234",
    service: "Classic Cut",
    barber: "James",
    time: "4:00 PM",
    status: "upcoming",
    price: "$35",
    tip: "-",
    duration: "30m",
    notes: "First time client",
  },
]

const statusConfig = {
  completed: {
    label: "Completed",
    icon: Check,
    className: "bg-gradient-to-r from-green-500/20 via-green-500/15 to-green-500/10 text-green-400 border-green-500/40 shadow-green-500/20",
    dot: "bg-green-400 shadow-lg shadow-green-500/50",
    glow: "shadow-[0_0_12px_rgba(34,197,94,0.3)]",
  },
  "in-progress": {
    label: "In Progress",
    icon: Zap,
    className: "bg-gradient-to-r from-emerald-500/25 via-emerald-500/20 to-emerald-500/15 text-emerald-300 border-emerald-400/50 shadow-emerald-500/30",
    dot: "bg-emerald-400 shadow-lg shadow-emerald-500/60 animate-pulse",
    glow: "shadow-[0_0_16px_rgba(16,185,129,0.4)] animate-pulse",
  },
  upcoming: {
    label: "Upcoming",
    icon: Clock,
    className: "bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-amber-500/5 text-amber-400/80 border-amber-500/30 shadow-amber-500/10",
    dot: "bg-amber-400/70 shadow-md shadow-amber-500/30",
    glow: "shadow-[0_0_8px_rgba(245,158,11,0.2)]",
  },
}

export function AppointmentsTable() {
  const [filter, setFilter] = useState<"all" | "completed" | "in-progress" | "upcoming">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAppointments = appointments.filter((apt) => {
    const matchesFilter = filter === "all" || apt.status === filter
    const matchesSearch =
      apt.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.barber.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const stats = {
    total: appointments.length,
    completed: appointments.filter((a) => a.status === "completed").length,
    inProgress: appointments.filter((a) => a.status === "in-progress").length,
    upcoming: appointments.filter((a) => a.status === "upcoming").length,
    totalRevenue: appointments
      .filter((a) => a.status === "completed")
      .reduce((sum, a) => sum + parseInt(a.price.replace("$", "")), 0),
  }

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-background/95 via-background/90 to-background/95 backdrop-blur-xl border border-border/50 shadow-xl shadow-black/10">
      {/* Subtle background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-emerald-500/[0.03]" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/8 via-transparent to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-emerald-500/6 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      <CardHeader className="relative z-10 pb-3 pt-4 px-4 border-b border-border/30">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/15 border border-emerald-500/30 shadow-sm">
              <ClipboardList className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <CardTitle className="text-sm font-bold tracking-tight">Today's Appointments</CardTitle>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="px-2 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/10">
              <span className="text-xs font-bold text-emerald-600">{stats.total}</span>
            </div>
            <div className="px-2 py-0.5 rounded border border-green-500/20 bg-green-500/10">
              <span className="text-xs font-bold text-green-600">{stats.completed}</span>
            </div>
            <div className="px-2 py-0.5 rounded border border-amber-500/20 bg-amber-500/10">
              <span className="text-xs font-bold text-amber-600">{stats.inProgress}</span>
            </div>
            <div className="px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/10">
              <span className="text-xs font-bold text-blue-600">${stats.totalRevenue}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 text-xs rounded-lg bg-background/50 border border-border/30 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 backdrop-blur-sm"
            />
          </div>
          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-background/50 border border-border/30 backdrop-blur-sm">
            <button
              onClick={() => setFilter("all")}
              className={`px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                filter === "all"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                filter === "completed"
                  ? "bg-green-500/20 text-green-600 border border-green-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              Done
            </button>
            <button
              onClick={() => setFilter("in-progress")}
              className={`px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                filter === "in-progress"
                  ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("upcoming")}
              className={`px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                filter === "upcoming"
                  ? "bg-amber-500/20 text-amber-600 border border-amber-500/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/30"
              }`}
            >
              Upcoming
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-4 pb-3">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed">
            <colgroup>
              <col className="w-[25%]" />
              <col className="w-[20%]" />
              <col className="w-[15%]" />
              <col className="w-[12%]" />
              <col className="w-[15%]" />
              <col className="w-[10%]" />
              <col className="w-[3%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-border/20">
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Client
                </th>
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Service
                </th>
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Barber
                </th>
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Time
                </th>
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-2 px-3 text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Price
                </th>
                <th className="text-right py-2 px-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.slice(0, 5).map((apt) => {
                const status = statusConfig[apt.status as keyof typeof statusConfig]
                const StatusIcon = status.icon
                return (
                  <tr
                    key={apt.id}
                    className="border-b border-border/15 hover:bg-emerald-500/5 transition-all duration-200 group/row"
                  >
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <div className="relative shrink-0">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/25 via-emerald-500/15 to-emerald-600/10 flex items-center justify-center text-[10px] font-bold text-emerald-200 border border-emerald-500/30 shadow-sm">
                            {apt.client
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          {apt.status === "in-progress" && (
                            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-background animate-pulse shadow-lg shadow-emerald-500/50" />
                          )}
                          {apt.status === "completed" && (
                            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-background shadow-lg shadow-green-500/50 flex items-center justify-center">
                              <Check className="w-1.5 h-1.5 text-background" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-bold block text-foreground leading-tight truncate">{apt.client}</span>
                          <span className="text-[9px] text-muted-foreground">{apt.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="text-xs font-semibold text-foreground block leading-tight">{apt.service}</span>
                      <span className="text-[9px] text-muted-foreground">{apt.duration}</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center text-[9px] font-bold border border-border/30">
                          {apt.barber[0]}
                        </div>
                        <span className="text-xs font-medium text-foreground">{apt.barber}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="text-xs font-bold text-foreground">{apt.time}</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge
                        variant="outline"
                        className={`${status.className} ${status.glow} text-[9px] font-bold px-2 py-0.5 border flex items-center gap-1.5 w-fit`}
                      >
                        <div className="relative">
                          <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                          {apt.status === "in-progress" && (
                            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          )}
                        </div>
                        <StatusIcon className="w-2.5 h-2.5" />
                        <span>{status.label}</span>
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground">{apt.price}</span>
                        {apt.tip !== "-" && (
                          <span className="text-[8px] text-emerald-400 font-semibold">+{apt.tip}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button className="p-1 rounded-lg hover:bg-emerald-500/10 transition-all opacity-0 group-hover/row:opacity-100 border border-transparent hover:border-emerald-500/30">
                        <MoreHorizontal className="w-3 h-3 text-muted-foreground group-hover/row:text-emerald-500" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-8">
            <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-2">
              <ClipboardList className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-xs font-semibold text-foreground mb-1">No appointments found</p>
            <p className="text-[10px] text-muted-foreground">Try adjusting your filters or search query</p>
          </div>
        )}
      </CardContent>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
